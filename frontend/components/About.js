import Icon from '@/components/Icon';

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
          <div className="about-visual">
            <div className="about-visual-ph">
              <Icon name="add_photo_alternate" />
              <span>Placeholder Gambar Laboratorium</span>
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-icon blue">
                <Icon name="visibility" />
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
                <Icon name="flag" />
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
      </div>
    </section>
  );
}
