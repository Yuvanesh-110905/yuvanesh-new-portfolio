import { useState, useEffect } from 'react'
import { NAV_LINKS, logoImg } from './data'

export default function Navbar({ activeSection, selectedTheme, onToggleTheme }) {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={{
        position:     'fixed',
        top: 0, left: 0, right: 0,
        zIndex:       100,
        background:   scrolled ? 'var(--nav)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition:   'all 0.3s',
        padding:      '0 5vw',
        display:      'flex',
        alignItems:   'center',
        justifyContent: 'space-between',
        height:       64,
      }}>
        {/* Brand Logo */}
        <img
          src={logoImg}
          alt="Yuva Logo"
          style={{ width: 42, height: 42, objectFit: 'contain', borderRadius: 8, border: '2px solid var(--logoBorder)' }}
        />

        {/* Desktop links */}
        <div className="deskn" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {NAV_LINKS.map(l => (
            <span
              key={l}
              className="nl"
              onClick={() => scrollTo(l)}
              style={{ color: activeSection === l ? '#38bdf8' : 'var(--muted)' }}
            >
              {l}
            </span>
          ))}
          <button
            className="gbtn-outline"
            onClick={onToggleTheme}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', fontSize: '.78rem' }}
          >
            {selectedTheme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button className="gbtn" style={{ padding: '8px 20px', fontSize: '.78rem' }} onClick={() => scrollTo('Contact')}>
            Hire Me
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="hamb"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{ display: 'block', width: 22, height: 2, background: 'var(--muted)', borderRadius: 2 }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      {/* Mobile menu */}
      <div className="mmenu" style={{ transform: menuOpen ? 'translateX(0)' : 'translateX(100%)', background: 'var(--surface-400)', borderLeft: '1px solid var(--border)' }}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.4rem', cursor: 'pointer' }}
        >
          ✕
        </button>
        {NAV_LINKS.map(l => (
          <span
            key={l}
            className="nl"
            onClick={() => scrollTo(l)}
            style={{ color: activeSection === l ? '#38bdf8' : 'var(--muted)', fontSize: '1rem' }}
          >
            {l}
          </span>
        ))}
        <button
          className="gbtn-outline"
          onClick={onToggleTheme}
          style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 8 }}
        >
          {selectedTheme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button className="gbtn" style={{ marginTop: 16 }} onClick={() => scrollTo('Contact')}>Hire Me</button>
      </div>
    </>
  )
}
