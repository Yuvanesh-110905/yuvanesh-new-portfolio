import { useState } from 'react'
import FadeIn from './FadeIn'
import { SKILLS } from './data'

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState('Languages')

  return (
    <section id="Skills" style={{ padding: '80px 5vw', background: 'var(--surface-100)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <FadeIn>
          <div className="section-head">
            <span className="section-label">What I Know</span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
        </FadeIn>

        <div className="slay" style={{ display: 'flex', gap: 24 }}>

          {/* Category tabs */}
          <FadeIn delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 200, flexShrink: 0 }}>
              {Object.keys(SKILLS).map(cat => (
                <button
                  key={cat}
                  className={`tbtn ${activeSkill === cat ? 'active' : ''}`}
                  onClick={() => setActiveSkill(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Skill chips */}
          <FadeIn delay={0.2} style={{ flex: 1 }}>
            <div style={{ flex: 1, background: 'var(--surface-200)', border: '1px solid var(--border)', borderRadius: 14, padding: '28px 24px', minHeight: 140 }}>
              <h3 style={{ color: '#38bdf8', fontWeight: 700, fontSize: '.85rem', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 18 }}>
                {activeSkill}
              </h3>
              <div>
                {SKILLS[activeSkill].map(s => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
