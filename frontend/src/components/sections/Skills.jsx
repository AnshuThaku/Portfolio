import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'

const techColors = {
  Java: '#b07219',
  JavaScript: '#f7df1e',
  'React.js': '#61dafb',
  'Node.js': '#68a063',
  'Express.js': '#ffffff',
  MongoDB: '#4db33d',
  'REST APIs': '#ff6b35',
  'Authentication (Session & JWT)': '#f59e0b',
  HTML: '#e34f26',
  CSS: '#264de4',
  EJS: '#a97bff',
  GitHub: '#f0f0f0',
  Postman: '#ff6c37',
  'CRUD Operations': '#10b981',
  'Schema Design': '#06b6d4',
  default: '#7c3aed',
}

const categoryIcons = {
  Programming: '⌨️',
  Frontend: '🎨',
  Backend: '⚙️',
  Database: '🗄️',
  Tools: '🛠️',
}

// Extracted so hooks are called at component level, not inside map()
function SkillCategory({ category, items }) {
  const catRef = useScrollAnimation()
  return (
    <div ref={catRef} className="skills__category anim-fade-up stagger-children">
      <h3 className="skills__category-title">
        <span>{categoryIcons[category] || '🔹'}</span> {category}
      </h3>
      <div className="skills__grid">
        {items.map((skill) => (
          <div className="skill__tag ripple-btn" key={skill}>
            <span className="skill__dot" style={{ background: techColors[skill] || techColors.default }} />
            {skill}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills({ skills }) {
  const titleRef = useScrollAnimation()

  if (!skills) return null
  const isGrouped = !Array.isArray(skills)

  return (
    <section className="section section--alt" id="skills">
      <div className="section__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle title="My" highlight="Skills" subtitle="Technologies I work with daily" />
        </div>

        {isGrouped ? (
          <div className="skills__categories">
            {Object.entries(skills).map(([category, items]) => (
              <SkillCategory key={category} category={category} items={items} />
            ))}
          </div>
        ) : (
          <div className="skills__grid stagger-children">
            {skills.map((skill) => (
              <div className="skill__tag ripple-btn" key={skill}>
                <span className="skill__dot" style={{ background: techColors[skill] || techColors.default }} />
                {skill}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
