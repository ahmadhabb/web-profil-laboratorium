'use strict';

const path = require('path');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

function createTables() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS research (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      description TEXT NOT NULL,
      icon        TEXT NOT NULL,
      icon_bg     TEXT NOT NULL,
      tag         TEXT NOT NULL,
      tag_color   TEXT NOT NULL,
      tag_bg      TEXT NOT NULL,
      tag_border  TEXT NOT NULL,
      sort        INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS team (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      initials    TEXT NOT NULL,
      role        TEXT NOT NULL,
      affiliation TEXT NOT NULL,
      avatar_from TEXT NOT NULL,
      avatar_to   TEXT NOT NULL,
      links       TEXT NOT NULL DEFAULT '[]',
      sort        INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS publications (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      year    INTEGER NOT NULL,
      title   TEXT NOT NULL,
      authors TEXT NOT NULL,
      venue   TEXT NOT NULL,
      sort    INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS facilities (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      description TEXT NOT NULL,
      icon        TEXT NOT NULL,
      icon_bg     TEXT NOT NULL,
      sort        INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS news (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      date    TEXT NOT NULL,
      title   TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      icon    TEXT NOT NULL,
      icon_bg TEXT NOT NULL,
      sort    INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS messages (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      institution TEXT,
      purpose     TEXT,
      message     TEXT NOT NULL,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      username      TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

const RESEARCH = [
  {
    title: 'Kecerdasan Buatan & Machine Learning',
    description: 'Pengembangan model AI untuk visi komputer, NLP, dan sistem rekomendasi cerdas berbasis data lokal.',
    icon: '🤖', icon_bg: '#EFF6FF',
    tag: 'AI / ML', tag_color: '#1D6FEB', tag_bg: '#EFF6FF', tag_border: '#BFDBFE',
  },
  {
    title: 'Rekayasa Perangkat Lunak',
    description: 'Metodologi pengembangan sistem berbasis cloud-native, microservices, dan DevOps untuk skala enterprise.',
    icon: '🌐', icon_bg: '#F0FDFA',
    tag: 'Software Eng.', tag_color: '#0D9488', tag_bg: '#F0FDFA', tag_border: '#99F6E4',
  },
  {
    title: 'Keamanan Siber',
    description: 'Analisis ancaman, deteksi intrusi, kriptografi modern, dan keamanan sistem IoT serta infrastruktur kritis.',
    icon: '🔒', icon_bg: '#FEF3C7',
    tag: 'Cybersecurity', tag_color: '#92400E', tag_bg: '#FEF3C7', tag_border: '#FDE68A',
  },
  {
    title: 'Jaringan & Sistem Terdistribusi',
    description: 'Riset protokol jaringan generasi berikutnya, komputasi tepi (edge computing), dan sistem terdistribusi skala besar.',
    icon: '📡', icon_bg: '#FDF2F8',
    tag: 'Networks', tag_color: '#9D174D', tag_bg: '#FDF2F8', tag_border: '#FBCFE8',
  },
];

const TEAM = [
  {
    name: 'Dr. Dewi Santosa, M.T.', initials: 'DS', role: 'Ketua Laboratorium',
    affiliation: 'Dosen Tetap · S3 ITB', avatar_from: '#1D6FEB', avatar_to: '#0D9488',
    links: [{ title: 'Email', label: '✉' }, { title: 'Scholar', label: '🎓' }, { title: 'LinkedIn', label: 'in' }],
  },
  {
    name: 'Rizky Pratama, M.Sc.', initials: 'RP', role: 'Peneliti Senior — AI',
    affiliation: 'Dosen Tetap · S2 UI', avatar_from: '#7C3AED', avatar_to: '#1D6FEB',
    links: [{ title: 'Email', label: '✉' }, { title: 'Scholar', label: '🎓' }, { title: 'LinkedIn', label: 'in' }],
  },
  {
    name: 'Andi Hidayat, M.Kom.', initials: 'AH', role: 'Peneliti — Cybersecurity',
    affiliation: 'Dosen Tetap · S2 UGM', avatar_from: '#0D9488', avatar_to: '#059669',
    links: [{ title: 'Email', label: '✉' }, { title: 'Scholar', label: '🎓' }, { title: 'GitHub', label: '⌨' }],
  },
  {
    name: 'Siti Nuraini, M.T.', initials: 'SN', role: 'Peneliti — Jaringan',
    affiliation: 'Dosen Luar Biasa · S2 ITS', avatar_from: '#DC2626', avatar_to: '#9D174D',
    links: [{ title: 'Email', label: '✉' }, { title: 'Scholar', label: '🎓' }, { title: 'LinkedIn', label: 'in' }],
  },
  {
    name: 'Bagas Wicaksono', initials: 'BW', role: 'Mahasiswa S2',
    affiliation: 'Riset ML · Semester 3', avatar_from: '#D97706', avatar_to: '#B45309',
    links: [{ title: 'Email', label: '✉' }, { title: 'GitHub', label: '⌨' }],
  },
  {
    name: 'Lina Fitriani', initials: 'LF', role: 'Mahasiswi S2',
    affiliation: 'Riset NLP · Semester 1', avatar_from: '#4F46E5', avatar_to: '#7C3AED',
    links: [{ title: 'Email', label: '✉' }, { title: 'GitHub', label: '⌨' }],
  },
];

const PUBLICATIONS = [
  {
    year: 2024,
    title: 'Hybrid Transformer-CNN Architecture for Batik Pattern Recognition in Indonesian Cultural Heritage',
    authors: 'Santosa D., Pratama R., Wicaksono B.',
    venue: '📄 IEEE Transactions on Image Processing — Vol. 33, pp. 1124–1136',
  },
  {
    year: 2024,
    title: 'Intrusion Detection System using Federated Learning for IoT Network Environments',
    authors: 'Hidayat A., Nuraini S., Santosa D.',
    venue: '📄 Computers & Security — Vol. 138, pp. 103672',
  },
  {
    year: 2023,
    title: 'Indonesian Sentiment Analysis Benchmark: A Multi-Domain Dataset and Evaluation Framework',
    authors: 'Fitriani L., Pratama R., Santosa D.',
    venue: '📄 International Journal of NLP · COLING 2023',
  },
  {
    year: 2023,
    title: 'Edge-Assisted Real-Time Video Analytics for Smart Campus Surveillance Systems',
    authors: 'Nuraini S., Hidayat A.',
    venue: '📄 ACM MobiSys 2023 · Best Paper Nominee',
  },
];

const FACILITIES = [
  {
    title: 'Klaster GPU Computing',
    description: '8× NVIDIA A100 80GB, 2× AMD EPYC 7763 CPU, 1TB RAM. Untuk pelatihan model deep learning skala besar.',
    icon: '🖥️', icon_bg: '#EFF6FF',
  },
  {
    title: 'Testbed Jaringan',
    description: 'Infrastruktur jaringan SDN dengan 40 node, emulator 5G private, dan perangkat IoT untuk riset protokol.',
    icon: '🌐', icon_bg: '#F0FDFA',
  },
  {
    title: 'Ruang Riset Kolaboratif',
    description: 'Ruang kerja terbuka 120 m² dengan workstation personal, zona diskusi, dan fasilitas video conference.',
    icon: '🔬', icon_bg: '#FEF3C7',
  },
];

const NEWS = [
  {
    date: '15 November 2024', icon: '🏆', icon_bg: '#EFF6FF',
    title: 'Mahasiswa S2 Raih Best Paper di IEEE ICACSIS 2024',
    excerpt: 'Bagas Wicaksono berhasil meraih penghargaan Best Student Paper pada konferensi bergengsi ICACSIS di Jakarta.',
  },
  {
    date: '3 Oktober 2024', icon: '🤝', icon_bg: '#F0FDFA',
    title: 'Penandatanganan MoU dengan PT. Telkom Indonesia',
    excerpt: 'Laboratorium resmi menjalin kerjasama riset dan pengembangan dengan Divisi Digital PT. Telkom Indonesia.',
  },
  {
    date: '20 September 2024', icon: '📅', icon_bg: '#FDF2F8',
    title: 'Workshop Intensif: Computer Vision dengan PyTorch',
    excerpt: 'Workshop 3 hari untuk mahasiswa dan dosen dengan narasumber dari Google Research dan Institut Teknologi Bandung.',
  },
];

function seedIfEmpty() {
  const seedTx = db.transaction(() => {
    if (db.prepare('SELECT COUNT(*) AS c FROM research').get().c === 0) {
      const stmt = db.prepare(`INSERT INTO research
        (title, description, icon, icon_bg, tag, tag_color, tag_bg, tag_border, sort)
        VALUES (@title, @description, @icon, @icon_bg, @tag, @tag_color, @tag_bg, @tag_border, @sort)`);
      RESEARCH.forEach((r, i) => stmt.run({ ...r, sort: i }));
    }

    if (db.prepare('SELECT COUNT(*) AS c FROM team').get().c === 0) {
      const stmt = db.prepare(`INSERT INTO team
        (name, initials, role, affiliation, avatar_from, avatar_to, links, sort)
        VALUES (@name, @initials, @role, @affiliation, @avatar_from, @avatar_to, @links, @sort)`);
      TEAM.forEach((m, i) => stmt.run({ ...m, links: JSON.stringify(m.links), sort: i }));
    }

    if (db.prepare('SELECT COUNT(*) AS c FROM publications').get().c === 0) {
      const stmt = db.prepare(`INSERT INTO publications
        (year, title, authors, venue, sort)
        VALUES (@year, @title, @authors, @venue, @sort)`);
      PUBLICATIONS.forEach((p, i) => stmt.run({ ...p, sort: i }));
    }

    if (db.prepare('SELECT COUNT(*) AS c FROM facilities').get().c === 0) {
      const stmt = db.prepare(`INSERT INTO facilities
        (title, description, icon, icon_bg, sort)
        VALUES (@title, @description, @icon, @icon_bg, @sort)`);
      FACILITIES.forEach((f, i) => stmt.run({ ...f, sort: i }));
    }

    if (db.prepare('SELECT COUNT(*) AS c FROM news').get().c === 0) {
      const stmt = db.prepare(`INSERT INTO news
        (date, title, excerpt, icon, icon_bg, sort)
        VALUES (@date, @title, @excerpt, @icon, @icon_bg, @sort)`);
      NEWS.forEach((n, i) => stmt.run({ ...n, sort: i }));
    }

    if (db.prepare('SELECT COUNT(*) AS c FROM users').get().c === 0) {
      const username = process.env.ADMIN_USERNAME || 'admin';
      const password = process.env.ADMIN_PASSWORD || 'admin123';
      db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
        .run(username, bcrypt.hashSync(password, 10));
      console.log(`✓ Akun admin default dibuat — username: "${username}", password: "${password}" (segera ganti!)`);
    }
  });
  seedTx();
}

function init() {
  createTables();
  seedIfEmpty();
  return db;
}

module.exports = { db, init };

// Jalankan langsung lewat `npm run seed` untuk membuat + mengisi database.
if (require.main === module) {
  init();
  console.log(`✓ Database siap di ${dbPath}`);
  process.exit(0);
}
