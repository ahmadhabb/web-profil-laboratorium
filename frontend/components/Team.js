import Thumb from '@/components/Thumb';
import Icon from '@/components/Icon';
import { LINK_ICON_BY_TITLE } from '@/lib/links';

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
          {members.map((m) => {
            const links = (m.links || []).filter((l) => l && l.url);
            return (
              <div className="team-card" key={m.id}>
                <div className="team-avatar">
                  <Thumb image={m.image} title={m.name} />
                </div>
                <h3>{m.name}</h3>
                <div className="role">{m.role}</div>
                <div className="affil">{m.affiliation}</div>
                {links.length > 0 && (
                  <div className="team-links">
                    {links.map((link, i) => (
                      <a
                        className="team-link"
                        href={link.url}
                        title={link.title}
                        target="_blank"
                        rel="noreferrer"
                        key={i}
                      >
                        <Icon name={LINK_ICON_BY_TITLE[link.title] || 'link'} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
