import { useLocation, Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'

export default function Success() {
  const { state } = useLocation()
  const { response_code, ts_utc, ts_verified, submission_id } = state || {}
  const [acknowledged, setAcknowledged] = useState(false)

  if (!response_code) {
    return (
      <div className="success-page">
        <div className="container">
          <p className="grey">No submission data found. <Link to="/submit">Submit an experience.</Link></p>
        </div>
      </div>
    )
  }

  const qrData = JSON.stringify({
    foremark: true,
    response_code,
    submission_id,
    ts_utc,
    ts_verified,
    tsa: 'FreeTSA.org',
    verify: 'https://freetsa.org/index_en.php'
  })

  return (
    <section className="success-page">
      <div className="container">

        {/* Response code — first thing they see */}
        <div className="response-code-box" style={{ marginBottom: '1.25rem' }}>
          <p className="response-code-box__label">Your response code</p>
          <p className="response-code-box__code">{response_code}</p>
          <p className="response-code-box__ts">
            Timestamped {ts_utc ? new Date(ts_utc).toUTCString() : 'unknown'}
          </p>
          {ts_verified && (
            <p className="ts-verified">RFC 3161 verified · FreeTSA.org</p>
          )}
          <p style={{ fontSize: '0.75rem', color: 'var(--grey)', marginTop: '0.75rem' }}>
            Submission ID: <span className="mono" style={{ fontSize: '0.7rem' }}>{submission_id}</span>
          </p>
        </div>

        {/* QR code */}
        <div style={{
          background: 'var(--dark)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '1.75rem',
          maxWidth: '380px',
          margin: '0 auto 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
          }}>
            Cryptographic proof — scan to save
          </p>
          <QRCodeSVG
            value={qrData}
            size={200}
            bgColor="transparent"
            fgColor="#f0ede6"
            level="M"
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--grey)', textAlign: 'center', lineHeight: 1.6 }}>
            This QR code contains your response code and RFC 3161 timestamp. Scan it with your phone camera to save a portable proof record.
          </p>
        </div>

        {/* Forced acknowledgment — gates the rest of the page */}
        <div style={{
          maxWidth: '480px',
          margin: '0 auto 2rem',
          padding: '1.25rem 1.5rem',
          border: acknowledged
            ? '1px solid rgba(78,205,196,0.35)'
            : '1px solid rgba(224,92,92,0.4)',
          background: acknowledged
            ? 'rgba(78,205,196,0.05)'
            : 'rgba(224,92,92,0.06)',
          borderRadius: '6px',
          transition: 'all 0.3s'
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: acknowledged ? 'var(--success)' : '#e05c5c',
            marginBottom: '0.75rem',
            fontWeight: 600
          }}>
            {acknowledged ? 'Response code saved' : 'Action required before continuing'}
          </p>
          <label style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            cursor: 'pointer',
            fontSize: '0.9rem',
            color: 'var(--white)',
            lineHeight: 1.6
          }}>
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={e => setAcknowledged(e.target.checked)}
              style={{ width: 'auto', marginTop: '3px', accentColor: 'var(--violet)', flexShrink: 0 }}
            />
            I have saved my response code ({response_code}) by screenshotting this page, scanning the QR code, or writing it down. I understand that without this code I cannot link a future event to this submission.
          </label>
        </div>

        {/* Everything below is gated on acknowledgment */}
        <div style={{
          opacity: acknowledged ? 1 : 0.25,
          pointerEvents: acknowledged ? 'auto' : 'none',
          transition: 'opacity 0.4s',
          textAlign: 'center'
        }}>
          <div className="success-page__icon">✦</div>
          <h1 className="success-page__title">Thank you.</h1>

          <p className="success-page__sub">
            Thank you for sharing your experience with The Synexis Project.
            This kind of contribution is exactly what makes serious precognition research possible.
          </p>

          <p style={{
            fontSize: '0.9rem',
            color: 'var(--grey-lt)',
            maxWidth: '480px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.8
          }}>
            Your submission is fully anonymous. Learn more about The Synexis Project at{' '}
            <a href="https://synexisproject.org" target="_blank" rel="noreferrer"
              style={{ color: 'var(--violet)' }}>
              synexisproject.org
            </a>.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              color: 'var(--grey-lt)',
              letterSpacing: '0.04em'
            }}>
              Return home
            </Link>
            <Link to="/followup" style={{
              display: 'inline-block',
              padding: '0.85rem 2rem',
              borderRadius: '4px',
              background: 'var(--violet)',
              color: 'var(--white)',
              fontWeight: 500
            }}>
              Submit Follow-up
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}
