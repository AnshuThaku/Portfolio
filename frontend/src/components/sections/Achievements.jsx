import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'

export default function Achievements({ achievements, softSkills }) {
  const titleRef = useScrollAnimation()
  const achieveRef = useScrollAnimation()
  const softRef = useScrollAnimation()

  const hasAchievements = achievements?.length > 0
  const hasSoftSkills = softSkills?.length > 0
  if (!hasAchievements && !hasSoftSkills) return null

  return (
    <section className="section section--alt" id="achievements">
      <div className="section__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle
            title="Achievements &"
            highlight="Certifications"
            subtitle="Recognition, wins, and personal strengths"
          />
        </div>

        {hasAchievements && (
          <div ref={achieveRef} className="achievements__grid stagger-children">
            {achievements.map((item, i) => (
              <div className="achievement__card" key={i}>
                <div className="achievement__icon">🏆</div>
                <div>
                  <h3 className="achievement__title">{item.title}</h3>
                  <p className="achievement__desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {hasSoftSkills && (
          <div ref={softRef} className="softskills__wrap anim-fade-up">
            <h3 className="softskills__heading">Soft Skills</h3>
            <div className="softskills__list">
              {softSkills.map((skill) => (
                <span className="softskill__tag" key={skill}>
                  <span className="softskill__check">✓</span> {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
