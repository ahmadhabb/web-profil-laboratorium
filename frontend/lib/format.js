// Helper format & konversi tanggal.
const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

// Konversi nilai apa pun -> ISO "YYYY-MM-DD" untuk <input type="date">.
// Mendukung data lama berformat teks Indonesia ("15 November 2024").
export function toISODate(value) {
  if (!value) return '';
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(s);
  if (m) {
    const idx = MONTHS_ID.findIndex((mo) => mo.toLowerCase() === m[2].toLowerCase());
    if (idx >= 0) {
      return `${m[3]}-${String(idx + 1).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`;
    }
  }
  return '';
}

// Format ISO "YYYY-MM-DD" -> "15 November 2024". Teks non-ISO dikembalikan apa adanya.
export function formatDateID(value) {
  if (!value) return '';
  const s = String(value);
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (!m) return s;
  return `${parseInt(m[3], 10)} ${MONTHS_ID[parseInt(m[2], 10) - 1]} ${m[1]}`;
}
