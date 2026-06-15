export default function News({ items = [] }) {
  return (
    <section id="berita">
      <div className="container">
        <span className="section-eyebrow">Berita & Kegiatan</span>
        <h2 className="section-title">Terkini dari Laboratorium</h2>
        <p className="section-sub">
          Update terbaru seputar penelitian, seminar, dan prestasi anggota laboratorium.
        </p>

        <div className="news-grid">
          {items.map((n) => (
            <div className="news-card" key={n.id}>
              <div className="news-img" style={{ background: n.icon_bg }}>
                {n.icon}
              </div>
              <div className="news-body">
                <div className="news-date">{n.date}</div>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
                <a className="news-link" href="#">Baca selengkapnya →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
