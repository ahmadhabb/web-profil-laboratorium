export default function Navbar() {
  return (
    <nav className="site-nav">
      <a href="#" className="nav-brand">
        <div className="nav-logo-mark">
          <svg viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="4" r="2" fill="white" />
            <circle cx="14.5" cy="12" r="2" fill="white" />
            <circle cx="3.5" cy="12" r="2" fill="white" />
            <line x1="9" y1="6" x2="14.5" y2="10" stroke="white" strokeWidth="1.2" />
            <line x1="9" y1="6" x2="3.5" y2="10" stroke="white" strokeWidth="1.2" />
            <line x1="14.5" y1="12" x2="3.5" y2="12" stroke="white" strokeWidth="1.2" />
          </svg>
        </div>
        LabRiset · Teknik Informatika
      </a>

      <ul className="nav-links">
        <li><a href="#tentang">Tentang</a></li>
        <li><a href="#penelitian">Penelitian</a></li>
        <li><a href="#tim">Tim</a></li>
        <li><a href="#publikasi">Publikasi</a></li>
        <li><a href="#fasilitas">Fasilitas</a></li>
        <li><a href="#berita">Berita</a></li>
      </ul>

      <a href="#kontak" className="nav-cta">Hubungi Kami</a>
    </nav>
  );
}
