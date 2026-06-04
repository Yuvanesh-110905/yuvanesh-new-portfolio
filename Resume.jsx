import { useState, useEffect } from 'react'
import FadeIn from './FadeIn'
import { resumeDoc } from './data'

export default function Resume() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth <= 768)
    updateMobile()
    window.addEventListener('resize', updateMobile)
    return () => window.removeEventListener('resize', updateMobile)
  }, [])

  const downloadResume = () => {
    const a = document.createElement('a')
    a.href = resumeDoc
    a.download = 'Yuvanesh_S_Resume.pdf'
    a.click()
  }

  return (
    <section id="Resume" style={{ padding: '80px 5vw' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        <FadeIn>
          <div className="section-head">
            <span className="section-label">My CV</span>
            <h2 className="section-title">Resume</h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="resume-sec">
            <div className="resume-preview">
              <embed
                src={resumeDoc + '#toolbar=0&navpanes=0'}
                type="application/pdf"
                title="Yuvanesh S Resume"
                style={{ width: '100%', height: '100%', border: 'none', overflow: 'hidden' }}
              />
              {isMobile && (
                <div className="resume-mobile-thumb">
                  <a href={resumeDoc} target="_blank" rel="noreferrer">
                    <div>
                      <div className="resume-thumb-icon">📄</div>
                      <div className="resume-thumb-text">Tap to open or download resume</div>
                      <div className="resume-thumb-subtext">Mobile preview may vary by browser</div>
                    </div>
                  </a>
                </div>
              )}
            </div>
            <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, borderTop: '1px solid rgba(15,23,42,0.08)' }}>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>Yuvanesh S – Full-Stack Developer</div>
                <div style={{ color: 'var(--muted)', fontSize: '.8rem', marginTop: 3 }}>B.Tech IT · Anna University · CGPA 8.3 / 10</div>
              </div>
              <button className="gbtn" onClick={downloadResume} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                ⬇ Download Resume
              </button>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  )
}
