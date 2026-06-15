export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />

      <div className="hero-badge">
        <span />
        Laboratorium Aktif · Universitas Negeri
      </div>

      <h1>
        Laboratorium <em>Teknik Mesin</em>
        <br />
        Fakultas Teknik
      </h1>

      <p>
        Pusat riset dan inovasi di bidang kecerdasan buatan, rekayasa perangkat
        lunak, dan sistem jaringan. Membuka peluang kolaborasi untuk peneliti,
        mahasiswa, dan industri.
      </p>

      <div className="hero-actions">
        <a href="#penelitian" className="btn-primary">Lihat Penelitian →</a>
        <a href="#tim" className="btn-outline">Kenali Tim Kami</a>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-num">12</span>
          <span className="stat-label">Peneliti Aktif</span>
        </div>
        <div className="stat">
          <span className="stat-num">47</span>
          <span className="stat-label">Publikasi</span>
        </div>
        <div className="stat">
          <span className="stat-num">8</span>
          <span className="stat-label">Proyek Berjalan</span>
        </div>
        <div className="stat">
          <span className="stat-num">2016</span>
          <span className="stat-label">Tahun Berdiri</span>
        </div>
      </div>
    </section>
  );
}
