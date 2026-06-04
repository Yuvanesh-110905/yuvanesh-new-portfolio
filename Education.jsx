import FadeIn from './FadeIn'
import { EDUCATION } from './data'

export default function Education() {
  return (
    <section id="Education" style={{ padding: '80px 5vw' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <FadeIn>
          <div className="section-head">
            <span className="section-label">Academic Background</span>
            <h2 className="section-title">Education</h2>
          </div>
        </FadeIn>

        {EDUCATION.map((edu, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="edu-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: 'var(--text)', fontSize: '1rem' }}>
                  {edu.degree}
                </h3>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  {edu.grade && (
                    <span style={{ color: '#00d4ff', fontWeight: 700, fontSize: '.88rem' }}>{edu.grade}</span>
                  )}
                  <span style={{ color: 'var(--subtle)', fontSize: '.78rem' }}>{edu.period}</span>
                </div>
              </div>
              <p style={{ color: 'var(--subtle)', fontSize: '.85rem' }}>{edu.school} — {edu.location}</p>
            </div>
          </FadeIn>
        ))}

      </div>
    </section>
  )
}
