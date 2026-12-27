import { useEffect, useState } from 'react'

const LINKS = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Work', '#work'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  try {
    localStorage.setItem('mk-theme', theme)
  } catch (e) {
    /* ignore */
  }
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('light')
  const [inverted, setInverted] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    let saved = 'light'
    try {
      saved = localStorage.getItem('mk-theme') || 'light'
    } catch (e) {
      saved = 'light'
    }
    setTheme(saved)
    applyTheme(saved)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-nav]'))
    const onScroll = () => {
      const y = 96
      let dark = false
      let current = ''
      const hero = document.querySelector('.hero')
      if (hero) {
        const r = hero.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) {
          const span = Math.max(1, r.height - window.innerHeight)
          const p = Math.min(1, Math.max(0, -r.top / span))
          dark = p > 0.95
          current = 'top'
        }
      }
      sections.forEach((s) => {
        const r = s.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) {
          dark = s.getAttribute('data-nav') === 'dark'
          current = s.id || ''
        }
      })
      setSolid(window.scrollY > 24 && current !== 'top')
      setInverted(dark)
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    applyTheme(next)
  }

  return (
    <header className={`nav ${open ? 'is-open' : ''} ${solid ? 'is-solid' : ''} ${inverted ? 'nav--dark' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <span className="nav__mark">MK</span>
          <span className="nav__name">Mohamed Khodeir</span>
        </a>

        <nav className="nav__links">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={active === href.slice(1) ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <button className="nav__theme" type="button" onClick={toggle} aria-label="Switch theme">
            {theme === 'light' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M12 2.6v2.2M12 19.2v2.2M4.2 12H2M22 12h-2.2M6.2 6.2 4.6 4.6M19.4 19.4l-1.6-1.6M17.8 6.2l1.6-1.6M4.6 19.4l1.6-1.6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
          <a className="pill pill--dark nav__cta" href="#contact">
            Start a project
          </a>
          <button
            className="nav__toggle"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
