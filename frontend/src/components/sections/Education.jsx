import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'

export default function Education({ education }) {
  const titleRef = useScrollAnimation()
  const listRef = useScrollAnimation()

  if (!education?.length) return null

  return (
    <section className="section" id="education">
      <div className="section__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle title="My" highlight="Education" subtitle="Academic background & qualifications" />
        </div>

        <div ref={listRef} className="education__grid stagger-children">
          {education.map((edu, i) => (
            <div className="education__card" key={i}>
              <div className="education__icon">🎓</div>
              <div className="education__body">
                <h3 className="education__degree">{edu.degree}</h3>
                <p className="education__institution">{edu.institution}</p>
                <div className="education__meta">
                  <span className="education__period">{edu.period}</span>
                  <span className="education__grade">{edu.grade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
