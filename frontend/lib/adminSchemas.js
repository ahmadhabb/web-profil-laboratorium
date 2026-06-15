// Definisi field tiap resource untuk form CRUD di halaman admin.
// type: text | textarea | number | json | image | date | year
export const SCHEMAS = {
  research: {
    label: 'Penelitian',
    fields: [
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'description', label: 'Deskripsi', type: 'textarea' },
      { name: 'image', label: 'Gambar (URL atau upload)', type: 'image' },
      { name: 'tag', label: 'Tag', type: 'text' },
      { name: 'tag_color', label: 'Warna teks tag', type: 'text' },
      { name: 'tag_bg', label: 'Warna BG tag', type: 'text' },
      { name: 'tag_border', label: 'Warna border tag', type: 'text' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  team: {
    label: 'Tim',
    fields: [
      { name: 'name', label: 'Nama', type: 'text' },
      { name: 'role', label: 'Peran', type: 'text' },
      { name: 'affiliation', label: 'Afiliasi', type: 'text' },
      { name: 'image', label: 'Foto (URL atau upload)', type: 'image' },
      {
        name: 'links',
        label: 'Links (format JSON)',
        type: 'json',
        placeholder: '[{"title":"Email"},{"title":"Scholar"},{"title":"GitHub"}]',
      },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  publications: {
    label: 'Publikasi',
    fields: [
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'year', label: 'Tahun', type: 'year' },
      { name: 'authors', label: 'Penulis', type: 'text' },
      { name: 'venue', label: 'Venue / Jurnal', type: 'text' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  facilities: {
    label: 'Fasilitas',
    fields: [
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'description', label: 'Deskripsi', type: 'textarea' },
      { name: 'image', label: 'Gambar (URL atau upload)', type: 'image' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  news: {
    label: 'Berita',
    fields: [
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'date', label: 'Tanggal', type: 'date' },
      { name: 'excerpt', label: 'Ringkasan', type: 'textarea' },
      { name: 'image', label: 'Gambar (URL atau upload)', type: 'image' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
};

// Urutan tab konten di dashboard
export const RESOURCE_ORDER = ['research', 'team', 'publications', 'facilities', 'news'];

// Catatan ikon link tim yang dikenali: Email, Scholar, LinkedIn, GitHub
