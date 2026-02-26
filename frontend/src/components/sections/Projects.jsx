import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'
import useRipple from '../../hooks/useRipple'

export default function Projects({ projects }) {
  const titleRef = useScrollAnimation()
  const gridRef = useScrollAnimation({ threshold: 0.08 })
  const createRipple = useRipple()

  if (!projects?.length) return null

  return (
    <section className="section" id="projects">
      <div className="section__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle title="Featured" highlight="Projects" subtitle="Things I've built" />
        </div>

        <div ref={gridRef} className="projects__grid stagger-children">
          {projects.map((project) => (
            <div className="project__card ripple-btn" key={project.id} onClick={createRipple}>
              <div className="project__header">
                <svg className="project__icon" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
                <a href={project.link} target="_blank" rel="noreferrer"
                  className="project__link" aria-label="View on GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.04c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.72.08-.72 1.2.08 1.82 1.22 1.82 1.22 1.06 1.82 2.78 1.3 3.46 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.34-5.46-5.94 0-1.32.46-2.38 1.22-3.22-.12-.3-.52-1.52.12-3.18 0 0 1-.32 3.28 1.22a11.4 11.4 0 0 1 3-.4c1.02.004 2.04.14 3 .4 2.26-1.54 3.26-1.22 3.26-1.22.64 1.66.24 2.88.12 3.18.76.84 1.22 1.9 1.22 3.22 0 4.6-2.8 5.64-5.48 5.92.42.38.8 1.1.8 2.22v3.3c0 .32.22.7.82.58A12.002 12.002 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
              </div>
              <h3 className="project__name">{project.name}</h3>
              <p className="project__desc">{project.description}</p>
              <div className="project__tech">
                {project.tech.map((t) => (
                  <span className="project__badge" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
