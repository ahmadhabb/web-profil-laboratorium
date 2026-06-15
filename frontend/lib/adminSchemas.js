// Definisi field tiap resource untuk form CRUD di halaman admin.
// type: text | textarea | number | json
export const SCHEMAS = {
  research: {
    label: 'Penelitian',
    fields: [
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'description', label: 'Deskripsi', type: 'textarea' },
      { name: 'icon', label: 'Ikon (emoji)', type: 'text' },
      { name: 'icon_bg', label: 'Warna BG ikon', type: 'text' },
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
      { name: 'initials', label: 'Inisial', type: 'text' },
      { name: 'role', label: 'Peran', type: 'text' },
      { name: 'affiliation', label: 'Afiliasi', type: 'text' },
      { name: 'avatar_from', label: 'Gradient dari (hex)', type: 'text' },
      { name: 'avatar_to', label: 'Gradient ke (hex)', type: 'text' },
      {
        name: 'links',
        label: 'Links (format JSON)',
        type: 'json',
        placeholder: '[{"title":"Email","label":"✉"},{"title":"GitHub","label":"⌨"}]',
      },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  publications: {
    label: 'Publikasi',
    fields: [
      { name: 'year', label: 'Tahun', type: 'number' },
      { name: 'title', label: 'Judul', type: 'text' },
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
      { name: 'icon', label: 'Ikon (emoji)', type: 'text' },
      { name: 'icon_bg', label: 'Warna BG ikon', type: 'text' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
  news: {
    label: 'Berita',
    fields: [
      { name: 'date', label: 'Tanggal (teks)', type: 'text' },
      { name: 'title', label: 'Judul', type: 'text' },
      { name: 'excerpt', label: 'Ringkasan', type: 'textarea' },
      { name: 'icon', label: 'Ikon (emoji)', type: 'text' },
      { name: 'icon_bg', label: 'Warna BG ikon', type: 'text' },
      { name: 'sort', label: 'Urutan', type: 'number' },
    ],
  },
};

// Urutan tab konten di dashboard
export const RESOURCE_ORDER = ['research', 'team', 'publications', 'facilities', 'news'];
