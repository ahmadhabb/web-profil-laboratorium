# LabRiset — Next.js + Express + SQLite

Konversi landing page Laboratorium Riset TI (semula satu file `index.html`) menjadi proyek full-stack:

- **frontend/** — Next.js 14 (App Router, JavaScript). Merender halaman dan mengambil data dari API.
- **backend/** — Express.js + SQLite (`better-sqlite3`). Menyajikan konten dan menyimpan pesan kontak.
- **reference/index.html** — file HTML asli, disimpan sebagai referensi.

```
wpl/
├─ backend/
│  ├─ db.js          # skema tabel + seed data + koneksi SQLite
│  ├─ server.js      # REST API Express
│  └─ database.sqlite (dibuat otomatis)
├─ frontend/
│  ├─ app/           # layout, page, globals.css
│  ├─ components/    # Navbar, Hero, About, Team, dst.
│  └─ lib/api.js     # helper fetch ke backend
└─ package.json      # skrip menjalankan keduanya sekaligus
```

## Prasyarat
- Node.js 18.17+ (disarankan 20+).

## Instalasi

```bash
npm run install:all
```

Perintah ini meng-install dependensi root, backend, dan frontend.

> Catatan: `better-sqlite3` adalah modul native. Saat install ia mengunduh prebuilt binary; jika gagal, ia compile dari source (butuh build tools). Di Windows umumnya berjalan otomatis.

## Menjalankan (mode pengembangan)

```bash
npm run dev
```

- Backend: http://localhost:4000
- Frontend: http://localhost:3000

Database `backend/database.sqlite` dibuat dan diisi otomatis saat backend pertama kali start. Untuk membuat/seed manual:

```bash
npm run seed
```

## Halaman Admin (`/admin`)

Buka **http://localhost:3000/admin** lalu login. Akun admin default dibuat otomatis saat seed:

```
username: admin
password: admin123
```

> Ganti password default ini di produksi. Kredensial bisa diubah lewat env `ADMIN_USERNAME` / `ADMIN_PASSWORD` (dibaca hanya saat tabel users masih kosong).

Di dashboard admin kamu bisa **menambah / mengedit / menghapus** seluruh konten (Penelitian, Tim, Publikasi, Fasilitas, Berita), melihat & menghapus **pesan masuk**, serta mengelola **akun user**. Perubahan langsung tersimpan ke SQLite dan tampil di situs (homepage `force-dynamic`, selalu ambil data terbaru).

### Cara menambah data
1. Jalankan proyek (`npm run dev`).
2. Buka `/admin`, login.
3. Pilih tab (mis. **Berita**) → klik **+ Tambah** → isi form → **Simpan**.

Autentikasi memakai **JWT** (disimpan di `localStorage` browser) + password di-hash dengan **bcrypt**. Endpoint tulis (`POST`/`PUT`/`DELETE`) wajib menyertakan header `Authorization: Bearer <token>`; endpoint baca (`GET`) tetap publik agar landing page berfungsi.

## Endpoint API (Express)

| Method | Endpoint                       | Auth | Keterangan                        |
|--------|--------------------------------|------|-----------------------------------|
| POST   | `/api/auth/login`              | —    | Login, kembalikan token JWT       |
| GET    | `/api/auth/me`                 | ✓    | Info user dari token              |
| GET    | `/api/auth/users`              | ✓    | Daftar user                       |
| POST   | `/api/auth/register`           | ✓    | Buat user baru                    |
| DELETE | `/api/auth/users/:id`          | ✓    | Hapus user                        |
| GET    | `/api/health`                  | —    | Cek status                        |
| GET    | `/api/{resource}`              | —    | List (research/team/publications/facilities/news) |
| GET    | `/api/{resource}/:id`          | —    | Detail satu item                  |
| POST   | `/api/{resource}`              | ✓    | Tambah item                       |
| PUT    | `/api/{resource}/:id`          | ✓    | Edit item                         |
| DELETE | `/api/{resource}/:id`          | ✓    | Hapus item                        |
| POST   | `/api/contact`                 | —    | Simpan pesan dari form kontak     |
| GET    | `/api/messages`                | ✓    | Daftar pesan masuk                |
| DELETE | `/api/messages/:id`            | ✓    | Hapus pesan                       |

Contoh kirim pesan:

```bash
curl -X POST http://localhost:4000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Budi","email":"budi@mail.com","message":"Halo"}'
```

## Konfigurasi (opsional)

Buat `frontend/.env.local` (lihat `.env.local.example`) bila backend tidak di `localhost:4000`:

```
NEXT_PUBLIC_API_URL=http://localhost:4000   # dipakai browser (form kontak)
API_URL=http://localhost:4000               # dipakai server (render data)
```

Port backend bisa diubah lewat env `PORT`.
