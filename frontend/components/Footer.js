export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <h4>Laboratorium Riset Teknologi Informasi</h4>
          <p>
            Fakultas Teknik · Universitas Negeri
            <br />
            Berafiliasi dengan Kemendikbudristek RI
          </p>
        </div>

        <div className="footer-col">
          <h5>Navigasi</h5>
          <ul>
            <li><a href="#tentang">Tentang Kami</a></li>
            <li><a href="#penelitian">Fokus Penelitian</a></li>
            <li><a href="#tim">Tim Peneliti</a></li>
            <li><a href="#publikasi">Publikasi</a></li>
            <li><a href="#fasilitas">Fasilitas</a></li>
            <li><a href="#berita">Berita</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Tautan</h5>
          <ul>
            <li><a href="#">Universitas</a></li>
            <li><a href="#">Fakultas Teknik</a></li>
            <li><a href="#">Google Scholar</a></li>
            <li><a href="#">SINTA Ristekdikti</a></li>
            <li><a href="#">Portal e-Journal</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Media Sosial</h5>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter / X</a></li>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">YouTube</a></li>
            <li><a href="#">GitHub</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2024 Laboratorium Riset Teknologi Informasi. Semua hak dilindungi.</span>
        <span>Dibuat dengan ❤ oleh Tim Lab</span>
      </div>
    </footer>
  );
}
