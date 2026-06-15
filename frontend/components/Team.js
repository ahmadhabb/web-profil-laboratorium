export default function Team({ members = [] }) {
  return (
    <section id="tim">
      <div className="container">
        <span className="section-eyebrow">Tim Kami</span>
        <h2 className="section-title">Peneliti & Staf Laboratorium</h2>
        <p className="section-sub">
          Diperkuat oleh peneliti berpengalaman dan mahasiswa pascasarjana yang berdedikasi.
        </p>

        <div className="team-grid">
          {members.map((m) => (
            <div className="team-card" key={m.id}>
              <div
                className="team-avatar"
                style={{ background: `linear-gradient(135deg, ${m.avatar_from}, ${m.avatar_to})` }}
              >
                {m.initials}
              </div>
              <h3>{m.name}</h3>
              <div className="role">{m.role}</div>
              <div className="affil">{m.affiliation}</div>
              <div className="team-links">
                {(m.links || []).map((link, i) => (
                  <a className="team-link" href="#" title={link.title} key={i}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
