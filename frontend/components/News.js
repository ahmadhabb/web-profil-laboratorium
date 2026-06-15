import Thumb from '@/components/Thumb';
import Icon from '@/components/Icon';
import { formatDateID } from '@/lib/format';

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
              <div className="news-img">
                <Thumb image={n.image} title={n.title} />
              </div>
              <div className="news-body">
                <div className="news-date">{formatDateID(n.date)}</div>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
                <a className="news-link" href="#">
                  Baca selengkapnya <Icon name="arrow_forward" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
