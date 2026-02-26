import { useState, useEffect } from 'react'
import useRipple from '../../hooks/useRipple'

const navLinks = ['About', 'Skills', 'Projects', 'Education', 'Achievements', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      // Highlight active section
      const sections = navLinks.map((l) => document.getElementById(l.toLowerCase()))
      const current = sections.findLast((el) => el && el.getBoundingClientRect().top <= 120)
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const createRipple = useRipple()

  const replayAnimation = (section) => {
    // All elements that carry entrance animation classes
    const animated = section.querySelectorAll(
      '.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-fade, .anim-scale, .stagger-children'
    )
    animated.forEach((el) => {
      el.classList.remove('animate-in')
      // Force browser reflow so the removed class takes effect before re-adding
      void el.offsetWidth
    })
    // Small delay so the scroll starts first, then elements animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        animated.forEach((el) => el.classList.add('animate-in'))
      })
    })
  }

  const scrollTo = (id, e) => {
    if (e) createRipple(e)
    const target = document.getElementById(id.toLowerCase())
    if (target) {
      const navbarHeight = 72
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight
      window.scrollTo({ top, behavior: 'smooth' })
      // Replay entrance animations after scroll settles
      setTimeout(() => replayAnimation(target), 420)
    }
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div
        className="navbar__brand ripple-btn"
        onClick={(e) => { createRipple(e); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
      >
        &lt;AK /&gt;
      </div>

      <button
        className="navbar__toggle ripple-btn"
        onClick={(e) => { createRipple(e); setMenuOpen(!menuOpen) }}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className={menuOpen ? 'open' : ''} />
        <span className={menuOpen ? 'open' : ''} />
        <span className={menuOpen ? 'open' : ''} />
      </button>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link}>
            <button
              onClick={(e) => scrollTo(link, e)}
              className={`ripple-btn ${active === link.toLowerCase() ? 'nav-active' : ''}`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
