import { profileImg } from './data'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '24px 5vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
      <span style={{ color: 'var(--subtle)', fontSize: '.78rem' }}>
        © 2026 Yuvanesh S · Full-Stack Developer · Chennai, TN
      </span>
      <button
        className="gbtn"
        style={{ padding: '8px 18px', fontSize: '.75rem' }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑ Top
      </button>
    </footer>
  )
}
