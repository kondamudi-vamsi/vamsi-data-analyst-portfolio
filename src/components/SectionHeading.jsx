export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
