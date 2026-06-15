import { getInitial, gradientFor, resolveImage } from '@/lib/media';

// Menampilkan gambar bila ada; jika tidak, fallback gradient acak + inisial (huruf pertama).
// Mengisi penuh container induknya (induk yang mengatur ukuran + overflow:hidden).
export default function Thumb({ image, title }) {
  const src = resolveImage(image);

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="thumb-fill" src={src} alt={title || ''} />;
  }

  return (
    <div className="thumb-fill" style={{ background: gradientFor(title) }}>
      {getInitial(title)}
    </div>
  );
}
