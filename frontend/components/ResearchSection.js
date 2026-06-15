import Thumb from '@/components/Thumb';

export default function ResearchSection({ items = [] }) {
  return (
    <section id="penelitian">
      <div className="container">
        <span className="section-eyebrow">Fokus Penelitian</span>
        <h2 className="section-title">Area Riset Unggulan</h2>
        <p className="section-sub">
          Empat pilar penelitian yang menjadi keunggulan kompetitif laboratorium kami.
        </p>

        <div className="research-grid">
          {items.map((item) => (
            <div className="research-card" key={item.id}>
              <div className="rc-icon">
                <Thumb image={item.image} title={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span
                className="rc-tag"
                style={{
                  background: item.tag_bg,
                  color: item.tag_color,
                  borderColor: item.tag_border,
                }}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
