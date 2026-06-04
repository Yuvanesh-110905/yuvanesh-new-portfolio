import { profileImg, STATS } from './data'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="About"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 5vw 60px', position: 'relative', overflow: 'hidden', background: 'var(--hero)' }}
    >
      {/* Background blobs */}
      <div className="blob" style={{ width: 500, height: 500, background: 'rgba(14,165,233,0.12)', top: '10%', right: '-10%' }} />
      <div className="blob" style={{ width: 300, height: 300, background: 'rgba(99,102,241,0.1)', bottom: '10%', left: '-5%' }} />

      <div
        className="hflex"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60, width: '100%', maxWidth: 1100, margin: '0 auto' }}
      >
        {/* Left: Text */}
        <div style={{ flex: 1, maxWidth: 580 }}>
          <div style={{ display: 'inline-block', background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.3)', borderRadius: 20, padding: '6px 16px', marginBottom: 20 }}>
            <span style={{ fontSize: '.75rem', color: '#38bdf8', letterSpacing: '.1em', fontWeight: 600, textTransform: 'uppercase' }}>
              Available for Internship
            </span>
          </div>

          <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 'clamp(2.4rem,6vw,4rem)', lineHeight: 1.1, marginBottom: 16, color: 'var(--text)', letterSpacing: '-.03em' }}>
            Yuvanesh S<span style={{ color: '#0ea5e9' }}>.</span>
          </h1>

          <h2 className="shimmer" style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 'clamp(1rem,2.5vw,1.4rem)', marginBottom: 24 }}>
            Software Engineering Intern · Full Stack Developer · AI-Enabled Web Apps
          </h2>

          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '.95rem', marginBottom: 36, maxWidth: 520 }}>
            Computer Science Engineering undergraduate (B.Tech IT, CGPA 8.3/10) with 2+ years of practical
            experience building full-stack web applications. Skilled in React.js, Node.js, Python, PHP,
            SQL, MongoDB, REST APIs, AI integrations, and responsive user interfaces.
          </p>

          <div className="hbtns" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button className="gbtn" onClick={() => scrollTo('Contact')}>Get In Touch</button>
            <button className="gbtn-outline" onClick={() => scrollTo('Resume')}>View Resume</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 28, marginTop: 44, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)', flexWrap: 'wrap' }}>
            {STATS.map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.8rem', fontWeight: 800, color: '#0ea5e9' }}>{num}</div>
                <div style={{ fontSize: '.75rem', color: 'var(--subtle)', letterSpacing: '.06em', textTransform: 'uppercase' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Avatar */}
        <div style={{ flexShrink: 0 }}>
          <div className="avatar-wrap" style={{ position: 'relative', width: 260, height: 260 }}>
            <div
              className="avatar-ring"
              style={{ width: 260, height: 260, padding: 4, background: 'linear-gradient(135deg,#0ea5e9,#6366f1)', borderRadius: '50%', overflow: 'hidden', boxSizing: 'border-box' }}
            >
              <img
                src={profileImg}
                alt="Yuvanesh S"
                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
            </div>
            <div style={{ position: 'absolute', bottom: -8, right: -8, background: '#10b981', borderRadius: 8, padding: '6px 12px', fontSize: '.7rem', fontWeight: 700, color: '#fff', border: '2px solid #060b14', letterSpacing: '.04em' }}>
              OPEN TO WORK
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
