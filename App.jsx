import { useState, useEffect } from 'react'
import { NAV_LINKS } from './data'

import Navbar         from './Navbar'
import Hero           from './Hero'
import Skills         from './Skills'
import Education      from './Education'
import Certifications from './Certifications'
import CertModal      from './CertModal'
import Resume         from './Resume'
import Contact        from './Contact'
import Footer         from './Footer'

const THEMES = {
  dark: {
    bg: '#060b14',
    text: '#e2e8f0',
    muted: '#94a3b8',
    subtle: '#64748b',
    surface100: 'rgba(255,255,255,0.01)',
    surface200: 'rgba(255,255,255,0.02)',
    surface300: 'rgba(255,255,255,0.03)',
    surface400: 'rgba(255,255,255,0.04)',
    surface500: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.06)',
    nav: 'rgba(6,11,20,0.92)',
    hero: 'transparent',
    logoBorder: '#ffffff',
  },
  light: {
    bg: '#ffffff',
    text: '#111827',
    muted: '#475569',
    subtle: '#6b7280',
    surface100: 'rgba(15,23,42,0.04)',
    surface200: 'rgba(15,23,42,0.06)',
    surface300: 'rgba(15,23,42,0.08)',
    surface400: 'rgba(15,23,42,0.12)',
    surface500: 'rgba(15,23,42,0.16)',
    border: 'rgba(15,23,42,0.12)',
    nav: 'rgba(255,255,255,0.95)',
    hero: 'rgba(15,23,42,0.16)',
    logoBorder: '#111827',
  },
}

export default function App() {
  const [activeSection, setActiveSection] = useState('About')
  const [certModal,     setCertModal]     = useState(null)
  const [theme, setTheme]               = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme') || 'dark'
  })
  const activeTheme = THEMES[theme] || THEMES.dark

  // Track active section for navbar highlight
  useEffect(() => {
    const els = NAV_LINKS.map(n => document.getElementById(n)).filter(Boolean)
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      { threshold: 0.35 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    Object.entries(activeTheme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value)
    })
    localStorage.setItem('theme', theme)
  }, [activeTheme, theme])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar
        activeSection={activeSection}
        selectedTheme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />

      <main>
        <Hero />
        <Skills />
        <Education />
        <Certifications onOpen={setCertModal} />
        <Resume />
        <Contact />
      </main>

      <Footer />

      {/* Certificate lightbox modal */}
      <CertModal index={certModal} onClose={() => setCertModal(null)} />
    </div>
  )
}
