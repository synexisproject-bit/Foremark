import { useLocation, Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'

export default function Success() {
  const { state } = useLocation()
  const { response_code, ts_utc, ts_verified, submission_id } = state || {}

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

        <div className="response-code-box" style={{ marginBottom: '1.5rem' }}>
          <p className="response-code-box__label">Your response code</p>
          <p className="response-code-box__code">{response_code}</p>
          <p className="response-code-box__ts">
            Timestamped {ts_utc ? new Date(ts_utc).toUTCString() : 'unknown'}
          </p>
          {ts_verified && (
            <p className="ts-verified">RFC 3161 verified · FreeTSA.org</p>
          )}
          <p style={{ fontSize: '0.78rem', color: 'var(--grey)', marginTop: '0.75rem' }}>
            Submission ID: <span className="mono" style={{ fontSize: '0.72rem' }}>{submission_id}</span>
          </p>
        </div>

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          color: '#e05c5c',
          fontWeight: 600,
          textAlign: 'center',
          marginBottom: '1.5rem',
          padding: '0.75rem 1rem',
          border: '1px solid rgba(224,92,92,0.3)',
          borderRadius: '4px',
          background: 'rgba(224,92,92,0.06)',
          letterSpacing: '0.04em',
        }}>
          Please screenshot and save your response code. You will need it to link a future event to this submission.
        </p>

        <div style={{
          background: 'var(--dark)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '2rem',
          maxWidth: '420px',
          margin: '0 auto 2rem',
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
            marginBottom: '0.25rem'
          }}>
            Cryptographic proof
          </p>
          <QRCodeSVG
            value={qrData}
            size={180}
            bgColor="transparent"
            fgColor="#f0ede6"
            level="M"
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--grey)', textAlign: 'center', lineHeight: 1.6 }}>
            This QR code contains your response code, submission ID, and RFC 3161 timestamp data. Scan it to preserve a portable record of your cryptographic proof of submission.
          </p>
        </div>

        <div className="success-page__icon">✦</div>
        <h1 className="success-page__title">Thank you.</h1>

        <p className="success-page__sub">
          Thank you for sharing your experience with The Synexis Project.
          This kind of contribution is exactly what makes serious precognition research possible.
        </p>

        <p style={{ fontSize: '0.92rem', color: 'var(--grey-lt)', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.8 }}>
          Your submission is fully anonymous unless you provided contact information.
          Learn more about The Synexis Project at{' '}
          <a href="https://synexisproject.org" target="_blank" rel="noreferrer" style={{ color: 'var(--violet)' }}>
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
    </section>
  )
}
