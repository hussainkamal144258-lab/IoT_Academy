import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Cpu, Menu, X } from 'lucide-react'
import { useLanguage } from '../../context/languageContext.js'

const navigationLinks = [
  { to: '/', key: 'home', end: true },
  { to: '/overview', key: 'overview' },
  { to: '/curriculum', key: 'curriculum' },
  { to: '/projects', key: 'projects' },
  { to: '/quizzes', key: 'quizzes' },
  { to: '/progress', key: 'progress' },
  { to: '/about', key: 'about' },
]

export default function Navbar() {
  const [openMenuLocationKey, setOpenMenuLocationKey] = useState(null)
  const { language, setLanguage, ui } = useLanguage()
  const location = useLocation()
  const menuOpen = openMenuLocationKey === location.key

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          className="brand-logo"
          to="/"
          aria-label={ui.brand.homeAria}
        >
          <Cpu size={27} aria-hidden="true" />
          <span className="brand-copy">
            <span>{ui.brand.name}</span>
            <small>{ui.brand.tag}</small>
          </span>
        </Link>

        <button
          className="mobile-menu-btn"
          type="button"
          aria-label={menuOpen ? ui.nav.menuClose : ui.nav.menuOpen}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() =>
            setOpenMenuLocationKey(menuOpen ? null : location.key)
          }
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          aria-label={ui.nav.label}
        >
          {navigationLinks.map(({ to, key, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' active' : ''}`
              }
              onClick={() => setOpenMenuLocationKey(null)}
            >
              {ui.nav[key]}
            </NavLink>
          ))}

          <div
            className="lang-switcher"
            role="group"
            aria-label={ui.languages.choose}
          >
            {['en', 'rw', 'ar'].map((code) => (
              <button
                key={code}
                className={`lang-btn${language === code ? ' active' : ''}`}
                type="button"
                aria-label={ui.languages[code]}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {ui.languages[code]}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
