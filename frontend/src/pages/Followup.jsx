import { useState } from 'react'
import axios from 'axios'
import { useTranslation } from 'react-i18next'

const API = import.meta.env.VITE_API_URL || 'https://foremark-api-650787689216.us-central1.run.app'

export default function Followup() {
  const { t } = useTranslation()
  const [code, setCode] = useState('')
  const [verified, setVerified] = useState(null)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({
    followup_reason: '', new_information: '', event_now_occurred: '',
    event_description: '', event_date: '', match_assessment: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function verifyCode() {
    setVerifying(true); setError(null)
    try {
      const res = await axios.get(`${API}/verify/${code.trim()}`)
      setVerified(res.data)
    } catch { setError(t('followup.error_code')) }
    finally { setVerifying(false) }
  }

  async function handleSubmit(e) {
    e.preventDefault(); setSubmitting(true)
    try {
      const res = await axios.post(`${API}/followup`, { response_code: code.trim(), ...form })
      setResult(res.data); setSubmitted(true)
    } catch (err) {
      const detail = err.response?.data?.detail
      setError(typeof detail === 'string' ? detail : t('followup.error_code'))
    } finally { setSubmitting(false) }
  }

  if (submitted && result) {
    return (
      <section className="success-page">
        <div className="container">
          <div className="success-page__icon">✦</div>
          <h1 className="success-page__title">{t('followup.recorded')}</h1>
          <p className="success-page__sub">{t('followup.recorded_sub')}</p>
          <div className="response-code-box">
            <p className="response-code-box__label">{t('success.timestamped')}</p>
            <p className="response-code-box__ts">{result.ts_utc ? new Date(result.ts_utc).toUTCString() : 'unknown'}</p>
            {result.ts_verified && <p className="ts-verified">{t('success.verified')}</p>}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="container">
        <div className="form-page__header">
          <h1 className="form-page__title">{t('followup.title')}</h1>
          <p className="form-page__sub">{t('followup.sub')}</p>
        </div>

        {!verified ? (
          <div className="form-card">
            <p className="form-section-title">{t('followup.code_label')}</p>
            <div className="field">
              <label className="field__label">{t('followup.code_label')}</label>
              <input type="text" placeholder={t('followup.code_placeholder')}
                value={code} onChange={e => setCode(e.target.value.toUpperCase())}
                className="mono" style={{ letterSpacing: '0.1em', fontSize: '1.1rem' }} />
              {error && <p className="field__error">{error}</p>}
            </div>
            <button className="btn-primary" onClick={verifyCode} disabled={!code || verifying}>
              {verifying ? t('followup.verifying') : t('followup.verify')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-card" style={{ marginBottom: '1rem', background: 'rgba(78,205,196,0.05)', borderColor: 'rgba(78,205,196,0.2)' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--success)' }}>
                {t('followup.verified_label')} <span className="mono">{new Date(verified.submitted_at_utc).toUTCString()}</span>
              </p>
            </div>
            <div className="form-card">
              <p className="form-section-title">{t('followup.title')}</p>
              <div className="field">
                <label className="field__label">Why are you submitting this follow-up?</label>
                <div className="radio-group">
                  {['A related event has now occurred','I have new information to add','I am correcting something in my original submission','Other'].map(opt => (
                    <label key={opt} className="radio-item">
                      <input type="radio" name="followup_reason" value={opt}
                        checked={form.followup_reason === opt}
                        onChange={e => setForm(f => ({ ...f, followup_reason: e.target.value }))} />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
              <div className="field">
                <label className="field__label">Describe the new information or event</label>
                <textarea rows={5} value={form.new_information}
                  onChange={e => setForm(f => ({ ...f, new_information: e.target.value }))}
                  placeholder="Describe what occurred..." />
              </div>
              <div className="field">
                <label className="field__label">Has a related event now occurred?</label>
                <div className="radio-group">
                  {['Yes','No','Not sure'].map(opt => (
                    <label key={opt} className="radio-item">
                      <input type="radio" name="event_now_occurred" value={opt}
                        checked={form.event_now_occurred === opt}
                        onChange={e => setForm(f => ({ ...f, event_now_occurred: e.target.value }))} />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
              {form.event_now_occurred === 'Yes' && (
                <>
                  <div className="field">
                    <label className="field__label">Describe the event</label>
                    <textarea rows={4} value={form.event_description}
                      onChange={e => setForm(f => ({ ...f, event_description: e.target.value }))}
                      placeholder="What occurred? No names or identifying information." />
                  </div>
                  <div className="field">
                    <label className="field__label">Event date <span>(if known)</span></label>
                    <input type="date" value={form.event_date}
                      onChange={e => setForm(f => ({ ...f, event_date: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label className="field__label">How closely did the event match your original experience?</label>
                    <div className="radio-group">
                      {['Very close match','Partial match','Broad thematic match','Unclear'].map(opt => (
                        <label key={opt} className="radio-item">
                          <input type="radio" name="match_assessment" value={opt}
                            checked={form.match_assessment === opt}
                            onChange={e => setForm(f => ({ ...f, match_assessment: e.target.value }))} />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {error && <p className="field__error" style={{ marginBottom: '1rem' }}>{error}</p>}
              <button type="submit" className="btn-primary" disabled={submitting || !form.followup_reason}>
                {submitting ? t('followup.submitting') : t('followup.submit')}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
