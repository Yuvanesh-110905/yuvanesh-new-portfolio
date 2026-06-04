import FadeIn from './FadeIn'
import { CERTS } from './data'

export default function Certifications({ onOpen }) {
  return (
    <section id="Certifications" style={{ padding: '80px 5vw', background: 'var(--surface-100)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <FadeIn>
          <div className="section-head">
            <span className="section-label">Achievements</span>
            <h2 className="section-title">Certifications & Training</h2>
          </div>
          <p style={{ textAlign: 'center', color: 'var(--subtle)', fontSize: '.82rem', marginBottom: 40, marginTop: -32 }}>
            Click any card to view the full certificate
          </p>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
          {CERTS.map((cert, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="certcard" onClick={() => onOpen(i)}>

                {/* Thumbnail */}
                <div style={{ height: 130, overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {cert.img ? (
                    <img
                      src={cert.img}
                      alt={cert.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  ) : cert.pdf ? (
                    <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center', background: '#0f172a', color: '#fff' }}>
                      <div style={{ textAlign: 'center', padding: '12px' }}>
                        <div style={{ fontSize: '2.6rem', lineHeight: 1 }}>{cert.icon}</div>
                        <div style={{ fontWeight: 700, fontSize: '.95rem', marginTop: 8 }}>{cert.title}</div>
                        <div style={{ fontSize: '.78rem', color: 'var(--subtle)', marginTop: 6 }}>PDF certificate</div>
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Card body */}
                <div style={{ padding: '16px 16px 18px' }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: 8 }}>{cert.icon}</div>
                  <div style={{ width: 28, height: 3, background: cert.color, borderRadius: 2, marginBottom: 10 }} />
                  <h3 style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--text)', marginBottom: 5, lineHeight: 1.3 }}>{cert.title}</h3>
                  <p style={{ color: 'var(--subtle)', fontSize: '.72rem', marginBottom: 3 }}>{cert.issuer}</p>
                  <p style={{ color: 'var(--muted)', fontSize: '.68rem' }}>{cert.role}</p>
                  <span style={{ marginTop: 10, display: 'inline-block', background: `${cert.color}18`, color: cert.color, borderRadius: 4, padding: '3px 10px', fontSize: '.68rem', fontWeight: 700 }}>
                    {cert.year}
                  </span>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  )
}
