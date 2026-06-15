// Helper fetch data dari API Express (dipakai di Server Components).
const API_URL = process.env.API_URL || 'http://localhost:4000';

export async function getContent(resource, fallback = []) {
  try {
    const res = await fetch(`${API_URL}/api/${resource}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[api] gagal memuat "${resource}": ${err.message}. Memakai data kosong.`);
    return fallback;
  }
}
