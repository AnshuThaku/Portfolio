import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'

export default function About({ profile }) {
  const titleRef = useScrollAnimation()
  const textRef = useScrollAnimation()
  const cardRef = useScrollAnimation()

  if (!profile) return null

  return (
    <section className="section" id="about">
      <div className="section__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle title="About" highlight="Me" subtitle="A little bit about who I am" />
        </div>

        <div className="about__grid">
          <div ref={textRef} className="about__text anim-fade-left">
            <p>{profile.summary}</p>
            <p>
              Based in <strong>{profile.location}</strong>, I'm passionate about turning ideas
              into elegant, functional products. I enjoy backend architecture, clean APIs,
              and building experiences that feel seamless to the user.
            </p>
            <div className="about__status">
              <span className="about__status-dot" />
              Open to internship opportunities
            </div>
          </div>

          <div ref={cardRef} className="about__card anim-fade-right">
            <div className="about__info-item">
              <span className="about__label">Location</span>
              <span>{profile.location}</span>
            </div>
            {profile.phone && (
              <div className="about__info-item">
                <span className="about__label">Phone</span>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </div>
            )}
            <div className="about__info-item">
              <span className="about__label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            {profile.social?.github && (
              <div className="about__info-item">
                <span className="about__label">GitHub</span>
                <a href={profile.social.github} target="_blank" rel="noreferrer">
                  {profile.social.github.replace('https://github.com/', '@')}
                </a>
              </div>
            )}
            {profile.social?.linkedin && (
              <div className="about__info-item">
                <span className="about__label">LinkedIn</span>
                <a href={`https://${profile.social.linkedin.replace('https://', '')}`} target="_blank" rel="noreferrer">
                  {profile.social.linkedin.replace('https://', '')}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
