import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { href: '#acasa', label: 'Acasă' },
  { href: '#oferte', label: 'Oferte' },
  { href: '#despre', label: 'Despre' },
  { href: '#testimoniale', label: 'Testimoniale' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <a href="#acasa" className="navbar__logo">
        <span className="navbar__logo-icon">🐚</span>
        <span className="navbar__logo-text">
          <span className="navbar__logo-name">SILVIA PE CAMINO</span>
          <span className="navbar__logo-sub">PELERINAJE</span>
        </span>
      </a>

      <button
        className="navbar__burger"
        aria-label="Deschide meniul"
        onClick={() => setOpen(o => !o)}
      >
        <span className={`bar ${open ? 'bar--open' : ''}`} />
        <span className={`bar ${open ? 'bar--open' : ''}`} />
        <span className={`bar ${open ? 'bar--open' : ''}`} />
      </button>

      <ul className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
        <li>
          <a href="tel:+40737207458" className="navbar__cta" onClick={() => setOpen(false)}>
            Rezervă locul
          </a>
        </li>
      </ul>
    </nav>
  )
}
