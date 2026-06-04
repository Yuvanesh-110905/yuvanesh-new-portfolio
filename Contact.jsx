import FadeIn from './FadeIn'

const CONTACT_ITEMS = [
  { icon: '📧', label: 'Email',    value: 'Yuvanesh0811@gmail.com', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=Yuvanesh0811@gmail.com&su=Hi%20Yuvanesh&body=Hi%20Yuvanesh', bg: 'rgba(14,165,233,0.12)' },
  { icon: '📱', label: 'Phone',    value: '+91 8939370547',          url: 'tel:+918939370547', bg: 'rgba(16,185,129,0.12)' },
  { icon: '📍', label: 'Location', value: 'Thoraipakkam, Chennai, TN', url: 'https://www.google.com/maps/search/?api=1&query=Thoraipakkam%2C%20Chennai%2C%20TN', bg: 'rgba(245,158,11,0.12)' },
]

const SOCIALS = [
  { label: 'LinkedIn', color: '#0ea5e9', icon: '🔗', url: 'https://www.linkedin.com/in/yuvanesh0811' },
  { label: 'GitHub',   color: '#a78bfa', icon: '🐙', url: 'https://github.com/Yuvanesh-110905' },
  { label: 'WhatsApp', color: '#25d366', icon: '💬', url: 'https://wa.me/918939370547?text=Hi%20Yuvanesh' },
]

export default function Contact() {
  return (
    <section id="Contact" style={{ padding: '80px 5vw 100px', background: 'var(--surface-100)' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>

        <FadeIn>
          <span className="section-label">Let's Connect</span>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Get In Touch</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 48, maxWidth: 480, margin: '12px auto 48px' }}>
            I'm actively seeking a software engineering internship. If you have an opportunity
            or just want to say hi, my inbox is always open.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {CONTACT_ITEMS.map(item => {
              const inner = (
                <div
                  className="citem"
                  style={{ cursor: item.url ? 'pointer' : 'default' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <div style={{ fontSize: '.72rem', color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ color: 'var(--text)', fontWeight: 500 }}>{item.value}</div>
                  </div>
                </div>
              )

              if (item.url) {
                const isExternal = item.url.startsWith('http')
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    {inner}
                  </a>
                )
              }

              return (
                <div key={item.label}>{inner}</div>
              )
            })}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(15,23,42,0.08)' }}>
            <p style={{ color: 'var(--subtle)', fontSize: '.78rem', marginBottom: 16 }}>Also reach me via</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {SOCIALS.map(({ label, icon, url, color }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 20px',
                    borderRadius: 6,
                    border: `1px solid ${color}33`,
                    color,
                    fontSize: '.78rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    letterSpacing: '.06em',
                  }}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  )
}
