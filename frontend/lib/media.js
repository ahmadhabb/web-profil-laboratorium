// Helper untuk gambar & fallback (gradient acak + inisial huruf pertama).
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// Palet gradient untuk fallback avatar/thumbnail
const GRADIENTS = [
  ['#1D6FEB', '#0D9488'],
  ['#7C3AED', '#1D6FEB'],
  ['#0D9488', '#059669'],
  ['#DC2626', '#9D174D'],
  ['#D97706', '#B45309'],
  ['#4F46E5', '#7C3AED'],
  ['#0EA5E9', '#6366F1'],
  ['#F43F5E', '#F59E0B'],
  ['#10B981', '#3B82F6'],
  ['#8B5CF6', '#EC4899'],
];

// Inisial = huruf pertama saja (otomatis)
export function getInitial(str) {
  const t = String(str || '').trim();
  return t ? t[0].toUpperCase() : '?';
}

// Gradient deterministik dari teks (stabil, tidak berubah tiap render)
export function gradientFor(str) {
  const s = String(str || '');
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  const [a, b] = GRADIENTS[h % GRADIENTS.length];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

// Path relatif (/uploads/..) -> URL absolut ke backend; URL eksternal dibiarkan.
export function resolveImage(url) {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  return `${API_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}
