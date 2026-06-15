'use strict';

const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { db, init } = require('./db');
const { hashPassword, verifyPassword, signToken, authRequired } = require('./auth');

init();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ───────────────────────── UPLOAD GAMBAR ─────────────────────────
const uploadDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = (path.extname(file.originalname) || '').toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (/^image\//.test(file.mimetype)) cb(null, true);
    else cb(new Error('Hanya file gambar yang diizinkan.'));
  },
});

// Sajikan file yang di-upload secara statis
app.use('/uploads', express.static(uploadDir));

// Endpoint upload (login). Kembalikan path relatif: /uploads/<file>
app.post('/api/upload', authRequired, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Tidak ada file yang diunggah.' });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ───────────────────────── AUTH ─────────────────────────
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Username atau password salah.' });
  }
  res.json({ token: signToken(user), user: { id: user.id, username: user.username } });
});

app.get('/api/auth/me', authRequired, (req, res) => {
  res.json({ user: { id: req.user.id, username: req.user.username } });
});

// Daftar user (admin)
app.get('/api/auth/users', authRequired, (req, res) => {
  res.json(db.prepare('SELECT id, username, created_at FROM users ORDER BY id').all());
});

// Buat user baru (hanya bisa oleh user yang sudah login)
app.post('/api/auth/register', authRequired, (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password minimal 6 karakter.' });
  }
  if (db.prepare('SELECT id FROM users WHERE username = ?').get(username)) {
    return res.status(409).json({ error: 'Username sudah dipakai.' });
  }
  const info = db
    .prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
    .run(String(username).trim(), hashPassword(String(password)));
  res.status(201).json({ user: { id: info.lastInsertRowid, username } });
});

// Hapus user (tidak boleh menghapus diri sendiri / user terakhir)
app.delete('/api/auth/users/:id', authRequired, (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) {
    return res.status(400).json({ error: 'Tidak bisa menghapus akun sendiri.' });
  }
  if (db.prepare('SELECT COUNT(*) AS c FROM users').get().c <= 1) {
    return res.status(400).json({ error: 'Minimal harus ada satu user.' });
  }
  const info = db.prepare('DELETE FROM users WHERE id = ?').run(id);
  if (info.changes === 0) return res.status(404).json({ error: 'User tidak ditemukan.' });
  res.json({ ok: true });
});

// ──────────────────── CRUD KONTEN (FACTORY) ────────────────────
// Membaca (GET) bersifat publik agar landing page tetap jalan.
// Menulis (POST/PUT/DELETE) wajib login.
const RESOURCES = {
  research: {
    columns: ['title', 'description', 'image', 'tag', 'tag_color', 'tag_bg', 'tag_border', 'sort'],
    order: 'sort, id',
  },
  team: {
    columns: ['name', 'role', 'affiliation', 'image', 'links', 'sort'],
    order: 'sort, id',
    parse: (row) => ({ ...row, links: JSON.parse(row.links || '[]') }),
    serialize: (body) => {
      const out = { ...body };
      if (out.links !== undefined) out.links = JSON.stringify(out.links || []);
      return out;
    },
  },
  publications: {
    columns: ['year', 'title', 'authors', 'venue', 'sort'],
    order: 'year DESC, sort, id',
  },
  facilities: {
    columns: ['title', 'description', 'image', 'sort'],
    order: 'sort, id',
  },
  news: {
    columns: ['date', 'title', 'excerpt', 'image', 'sort'],
    order: 'sort, id',
  },
};

function registerResource(name, cfg) {
  const cols = cfg.columns;
  const order = cfg.order || 'id';
  const parse = cfg.parse || ((row) => row);
  const serialize = cfg.serialize || ((body) => body);

  // LIST (publik)
  app.get(`/api/${name}`, (req, res) => {
    const rows = db.prepare(`SELECT * FROM ${name} ORDER BY ${order}`).all();
    res.json(rows.map(parse));
  });

  // DETAIL (publik)
  app.get(`/api/${name}/:id`, (req, res) => {
    const row = db.prepare(`SELECT * FROM ${name} WHERE id = ?`).get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json(parse(row));
  });

  // CREATE (login)
  app.post(`/api/${name}`, authRequired, (req, res) => {
    const body = serialize(req.body || {});
    const values = {};
    cols.forEach((c) => { values[c] = body[c] !== undefined ? body[c] : null; });
    const placeholders = cols.map((c) => `@${c}`).join(', ');
    const info = db
      .prepare(`INSERT INTO ${name} (${cols.join(', ')}) VALUES (${placeholders})`)
      .run(values);
    const row = db.prepare(`SELECT * FROM ${name} WHERE id = ?`).get(info.lastInsertRowid);
    res.status(201).json(parse(row));
  });

  // UPDATE (login)
  app.put(`/api/${name}/:id`, authRequired, (req, res) => {
    const existing = db.prepare(`SELECT * FROM ${name} WHERE id = ?`).get(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    const body = serialize(req.body || {});
    const values = { id: req.params.id };
    cols.forEach((c) => { values[c] = body[c] !== undefined ? body[c] : existing[c]; });
    const setClause = cols.map((c) => `${c} = @${c}`).join(', ');
    db.prepare(`UPDATE ${name} SET ${setClause} WHERE id = @id`).run(values);
    const row = db.prepare(`SELECT * FROM ${name} WHERE id = ?`).get(req.params.id);
    res.json(parse(row));
  });

  // DELETE (login)
  app.delete(`/api/${name}/:id`, authRequired, (req, res) => {
    const info = db.prepare(`DELETE FROM ${name} WHERE id = ?`).run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json({ ok: true });
  });
}

Object.entries(RESOURCES).forEach(([name, cfg]) => registerResource(name, cfg));

// ───────────────────────── KONTAK & PESAN ─────────────────────────
// Simpan pesan dari form kontak (publik)
app.post('/api/contact', (req, res) => {
  const { name, email, institution, purpose, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Nama, email, dan pesan wajib diisi.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Format email tidak valid.' });
  }
  const info = db
    .prepare(`INSERT INTO messages (name, email, institution, purpose, message)
              VALUES (@name, @email, @institution, @purpose, @message)`)
    .run({
      name: String(name).trim(),
      email: String(email).trim(),
      institution: institution ? String(institution).trim() : null,
      purpose: purpose ? String(purpose).trim() : null,
      message: String(message).trim(),
    });
  res.status(201).json({ id: info.lastInsertRowid, message: 'Pesan berhasil dikirim.' });
});

// Lihat pesan masuk (login)
app.get('/api/messages', authRequired, (req, res) => {
  res.json(db.prepare('SELECT * FROM messages ORDER BY created_at DESC, id DESC').all());
});

// Hapus pesan (login)
app.delete('/api/messages/:id', authRequired, (req, res) => {
  const info = db.prepare('DELETE FROM messages WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Pesan tidak ditemukan.' });
  res.json({ ok: true });
});

app.use((req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan.' }));

// Error handler (mis. error upload multer: ukuran/tipe file)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const msg = err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE'
    ? 'Ukuran file maksimal 5 MB.'
    : err.message || 'Terjadi kesalahan server.';
  res.status(400).json({ error: msg });
});

app.listen(PORT, () => {
  console.log(`✓ API LabRiset berjalan di http://localhost:${PORT}`);
});
