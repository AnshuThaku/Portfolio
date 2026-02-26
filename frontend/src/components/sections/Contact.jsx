import useScrollAnimation from '../../hooks/useScrollAnimation'
import SectionTitle from '../ui/SectionTitle'
import RippleButton from '../ui/RippleButton'

export default function Contact({ profile }) {
  const titleRef = useScrollAnimation()
  const cardsRef = useScrollAnimation()

  if (!profile) return null

  return (
    <section className="section" id="contact">
      <div className="section__container contact__container">
        <div ref={titleRef} className="anim-fade-up">
          <SectionTitle
            title="Get In"
            highlight="Touch"
            subtitle="I'm open to new opportunities. Have a question or a project in mind? Let's talk!"
          />
        </div>

        <div ref={cardsRef} className="contact__links stagger-children">
          <a href={`mailto:${profile.email}`} className="contact__card ripple-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
              <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <span>{profile.email}</span>
          </a>

          {profile.phone && (
            <a href={`tel:${profile.phone}`} className="contact__card ripple-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              <span>{profile.phone}</span>
            </a>
          )}

          {profile.social?.github && (
            <a href={profile.social.github} target="_blank" rel="noreferrer" className="contact__card ripple-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.04c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.72.08-.72 1.2.08 1.82 1.22 1.82 1.22 1.06 1.82 2.78 1.3 3.46 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.34-5.46-5.94 0-1.32.46-2.38 1.22-3.22-.12-.3-.52-1.52.12-3.18 0 0 1-.32 3.28 1.22a11.4 11.4 0 0 1 3-.4c1.02.004 2.04.14 3 .4 2.26-1.54 3.26-1.22 3.26-1.22.64 1.66.24 2.88.12 3.18.76.84 1.22 1.9 1.22 3.22 0 4.6-2.8 5.64-5.48 5.92.42.38.8 1.1.8 2.22v3.3c0 .32.22.7.82.58A12.002 12.002 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </a>
          )}

          {profile.social?.linkedin && (
            <a href={`https://${profile.social.linkedin.replace('https://', '')}`} target="_blank" rel="noreferrer" className="contact__card ripple-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
          )}
        </div>

        <RippleButton href={`mailto:${profile.email}`} className="btn btn--primary contact__cta">
          Say Hello ✉️
        </RippleButton>
      </div>
    </section>
  )
}
