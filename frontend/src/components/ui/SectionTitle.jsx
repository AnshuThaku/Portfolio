export default function SectionTitle({ preTitle, title, highlight, subtitle }) {
  return (
    <div className="section-title__wrap">
      {preTitle && <p className="section-title__pre">{preTitle}</p>}
      <h2 className="section__title">
        {title} {highlight && <span className="highlight">{highlight}</span>}
      </h2>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </div>
  )
}
