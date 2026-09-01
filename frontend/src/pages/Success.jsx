import { useLocation, Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Success() {
  const { state } = useLocation()
  const { response_code, ts_utc, ts_verified, submission_id } = state || {}
  const [acknowledged, setAcknowledged] = useState(false)
  const { t } = useTranslation()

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
    foremark: true, response_code, submission_id, ts_utc, ts_verified,
    tsa: 'FreeTSA.org', verify: 'https://freetsa.org/index_en.php'
  })

  return (
    <section className="success-page">
      <div className="container">

        <div className="response-code-box" style={{ marginBottom: '1.25rem' }}>
          <p className="response-code-box__label">{t('success.your_code')}</p>
          <p className="response-code-box__code">{response_code}</p>
          <p className="response-code-box__ts">
            {t('success.timestamped')} {ts_utc ? new Date(ts_utc).toUTCString() : 'unknown'}
          </p>
          {ts_verified && <p className="ts-verified">{t('success.verified')}</p>}
          <p style={{ fontSize: '0.75rem', color: 'var(--grey)', marginTop: '0.75rem' }}>
            {t('success.submission_id')}: <span className="mono" style={{ fontSize: '0.7rem' }}>{submission_id}</span>
          </p>
        </div>

        <div style={{ background: 'var(--dark)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.75rem', maxWidth: '380px', margin: '0 auto 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)' }}>
            {t('success.qr_label')}
          </p>
          <QRCodeSVG value={qrData} size={200} bgColor="transparent" fgColor="#f0ede6" level="M" />
          <p style={{ fontSize: '0.75rem', color: 'var(--grey)', textAlign: 'center', lineHeight: 1.6 }}>
            {t('success.qr_hint')}
          </p>
        </div>

        <div style={{ maxWidth: '480px', margin: '0 auto 2rem', padding: '1.25rem 1.5rem',
          border: acknowledged ? '1px solid rgba(78,205,196,0.35)' : '1px solid rgba(224,92,92,0.4)',
          background: acknowledged ? 'rgba(78,205,196,0.05)' : 'rgba(224,92,92,0.06)',
          borderRadius: '6px', transition: 'all 0.3s' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
            color: acknowledged ? 'var(--success)' : '#e05c5c', marginBottom: '0.75rem', fontWeight: 600 }}>
            {acknowledged ? t('success.ack_done') : t('success.ack_required')}
          </p>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--white)', lineHeight: 1.6 }}>
            <input type="checkbox" checked={acknowledged} onChange={e => setAcknowledged(e.target.checked)}
              style={{ width: 'auto', marginTop: '3px', accentColor: 'var(--violet)', flexShrink: 0 }} />
            {t('success.ack_label', { code: response_code })}
          </label>
        </div>

        <div style={{ opacity: acknowledged ? 1 : 0.25, pointerEvents: acknowledged ? 'auto' : 'none', transition: 'opacity 0.4s', textAlign: 'center' }}>
          <div className="success-page__icon">✦</div>
          <h1 className="success-page__title">{t('success.thank_you')}</h1>
          <p className="success-page__sub">{t('success.sub')}</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--grey-lt)', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.8 }}>
            {t('success.anonymous')} <a href="https://synexisproject.org" target="_blank" rel="noreferrer" style={{ color: 'var(--violet)' }}>synexisproject.org</a>.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" style={{ display: 'inline-block', padding: '0.75rem 1.5rem', borderRadius: '4px', border: '1px solid var(--border)', color: 'var(--grey-lt)', letterSpacing: '0.04em' }}>
              {t('success.return_home')}
            </Link>
            <Link to="/followup" style={{ display: 'inline-block', padding: '0.85rem 2rem', borderRadius: '4px', background: 'var(--violet)', color: 'var(--white)', fontWeight: 500 }}>
              {t('success.submit_followup')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
