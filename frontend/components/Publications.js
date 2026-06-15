import Icon from '@/components/Icon';

export default function Publications({ items = [] }) {
  return (
    <section id="publikasi">
      <div className="container">
        <span className="section-eyebrow">Publikasi</span>
        <h2 className="section-title">Publikasi Terbaru</h2>
        <p className="section-sub">
          Karya ilmiah kami yang telah diterbitkan di jurnal dan konferensi
          internasional bereputasi.
        </p>

        <div className="pub-list">
          {items.map((p) => (
            <div className="pub-item" key={p.id}>
              <div className="pub-year">{p.year}</div>
              <div>
                <h4>{p.title}</h4>
                <div className="pub-authors">{p.authors}</div>
                <div className="pub-venue">
                  <Icon name="article" />
                  {String(p.venue).replace(/^[^\p{L}\d]+/u, '')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
