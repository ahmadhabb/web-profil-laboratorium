import Thumb from '@/components/Thumb';

export default function Facilities({ items = [] }) {
  return (
    <section id="fasilitas">
      <div className="container">
        <span className="section-eyebrow">Fasilitas</span>
        <h2 className="section-title">Infrastruktur & Peralatan</h2>
        <p className="section-sub">
          Kami menyediakan fasilitas mutakhir untuk mendukung riset berkualitas tinggi.
        </p>

        <div className="facilities-grid">
          {items.map((f) => (
            <div className="fac-card" key={f.id}>
              <div className="fac-img">
                <Thumb image={f.image} title={f.title} />
              </div>
              <div className="fac-body">
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
