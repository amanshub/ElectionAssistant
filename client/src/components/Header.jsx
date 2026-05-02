import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const navItems = [
  { path: '/', key: 'nav.home' },
  { path: '/timeline', key: 'nav.timeline' },
  { path: '/checklist', key: 'nav.checklist' },
  { path: '/news', key: 'nav.news' },
  { path: '/updates', key: 'nav.updates' },
]

export default function Header() {
  const { t, toggleLanguage, language } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      height: 'var(--header-h)',
    }}>
      <div className="container" style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <span style={{ fontSize: '1.5rem' }}>🗳️</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', lineHeight: 1.2 }}>
              {t('nav.title')}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              {t('nav.subtitle')}
            </div>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'nowrap' }}
          className="desktop-nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              style={({ isActive }) => ({
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--primary-light)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              })}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: '2px solid var(--primary)',
              background: 'transparent',
              color: 'var(--primary)',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
              letterSpacing: '0.03em',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--primary)'
              e.target.style.color = 'white'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent'
              e.target.style.color = 'var(--primary)'
            }}
          >
            {t('language.toggle')}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: 'var(--text)',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '12px 24px 16px',
        }}>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                display: 'block',
                padding: '10px 0',
                borderBottom: '1px solid var(--border)',
                color: isActive ? 'var(--primary)' : 'var(--text)',
                fontWeight: isActive ? 600 : 400,
                textDecoration: 'none',
                fontSize: '0.95rem',
              })}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </header>
  )
}
