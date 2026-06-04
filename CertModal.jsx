import { CERTS } from './data'

export default function CertModal({ index, onClose }) {
  if (index === null) return null
  const cert = CERTS[index]

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-inner" onClick={e => e.stopPropagation()}>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{ position: 'sticky', top: 12, float: 'right', marginRight: 12, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '50%', width: 34, height: 34, cursor: 'pointer', fontSize: '1.1rem', zIndex: 10 }}
        >
          ✕
        </button>

        {/* Full certificate preview */}
        {cert.pdf ? (
          <embed
            src={cert.pdf}
            type="application/pdf"
            style={{ width: '100%', minHeight: '80vh', borderRadius: '14px 14px 0 0', overflow: 'hidden' }}
          />
        ) : (cert.type === 'pdf' && typeof cert.img === 'string' && cert.img.toLowerCase().endsWith('.pdf')) ? (
          <embed
            src={cert.img}
            type="application/pdf"
            style={{ width: '100%', minHeight: '80vh', borderRadius: '14px 14px 0 0', overflow: 'hidden' }}
          />
        ) : (
          <img
            src={cert.img}
            alt={cert.title}
            style={{ width: '100%', display: 'block', borderRadius: '14px 14px 0 0' }}
          />
        )}

        {/* Footer */}
        <div style={{ padding: '16px 20px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>{cert.title}</div>
            <div style={{ color: '#64748b', fontSize: '.82rem', marginTop: 4 }}>{cert.issuer} · {cert.role}</div>
          </div>
          <a
            href={cert.pdf ? cert.pdf : cert.img}
            download={cert.title.replace(/\s+/g, '_') + (cert.pdf || (cert.type === 'pdf' && typeof cert.img === 'string' && cert.img.toLowerCase().endsWith('.pdf') ) ? '.pdf' : '.jpg')}
            style={{ background: 'linear-gradient(135deg,#0ea5e9,#6366f1)', color: '#fff', borderRadius: 6, padding: '8px 20px', fontSize: '.8rem', fontWeight: 700, textDecoration: 'none' }}
          >
            ⬇ Download
          </a>
        </div>

      </div>
    </div>
  )
}
