// Definisi 3 jenis tautan tim. `key` disimpan sebagai `title` di DB.
export const TEAM_LINKS = [
  { key: 'Email', label: 'Email', icon: 'mail', placeholder: 'mailto:nama@email.com' },
  { key: 'Scholar', label: 'Scholar / Web', icon: 'school', placeholder: 'https://scholar.google.com/...' },
  { key: 'GitHub', label: 'GitHub', icon: 'code', placeholder: 'https://github.com/username' },
];

// Pemetaan title -> ikon Material Symbols (dipakai komponen publik).
export const LINK_ICON_BY_TITLE = Object.fromEntries(TEAM_LINKS.map((l) => [l.key, l.icon]));
