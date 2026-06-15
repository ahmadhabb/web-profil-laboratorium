export default function About() {
  return (
    <section id="tentang">
      <div className="container">
        <span className="section-eyebrow">Tentang Kami</span>
        <h2 className="section-title">Mendorong Inovasi melalui Riset Berkualitas</h2>
        <p className="section-sub">
          Kami berkomitmen menghasilkan penelitian berdampak tinggi dan mencetak
          generasi peneliti yang kompeten.
        </p>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon blue">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D6FEB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h3>Visi</h3>
            <p>
              Menjadi laboratorium riset unggulan di tingkat nasional dan
              internasional dalam pengembangan teknologi informasi yang inovatif,
              berkelanjutan, dan berdampak nyata bagi masyarakat.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon teal">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3>Misi</h3>
            <p>
              Menyelenggarakan riset berkualitas tinggi, membina sumber daya
              manusia yang inovatif, membangun kemitraan strategis dengan industri
              dan pemerintah, serta mempublikasikan hasil penelitian di jurnal
              bereputasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
