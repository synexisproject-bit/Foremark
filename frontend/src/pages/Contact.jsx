import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    setSubmitted(true)
    setSubmitting(false)
  }

  if (submitted) {
    return (
      <section className="success-page">
        <div className="container">
          <div className="success-page__icon">✦</div>
          <h1 className="success-page__title">Message received.</h1>
          <p className="success-page__sub">
            Thank you for reaching out. We read every message and will be in touch if a response is needed.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="container">
        <div className="form-page__header">
          <h1 className="form-page__title">Contact</h1>
          <p className="form-page__sub">
            Questions, research inquiries, collaboration proposals, or general feedback.
            You can also reach us directly at <a href="mailto:research@synexisproject.org" style={{ color: 'var(--violet)' }}>research@synexisproject.org</a>.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-card">
            <p className="form-section-title">Your message</p>

            <div className="field__row">
              <div className="field">
                <label className="field__label">Name <span>(optional)</span></label>
                <input type="text" value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="How should we address you?" />
              </div>
              <div className="field">
                <label className="field__label">Email <span>(optional)</span></label>
                <input type="email" value={form.email}
                  onChange={e => set('email', e.target.value)}
                  placeholder="If you would like a reply" />
              </div>
            </div>

            <div className="field">
              <label className="field__label">Subject</label>
              <div className="radio-group" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                {['General question', 'Research inquiry', 'Collaboration proposal', 'Technical issue', 'Media or press', 'Other'].map(opt => (
                  <label key={opt} className="radio-item" style={{
                    padding: '0.4rem 0.9rem',
                    border: '1px solid ' + (form.subject === opt ? 'var(--violet)' : 'var(--border)'),
                    borderRadius: '4px',
                    background: form.subject === opt ? 'rgba(139,124,248,0.1)' : 'transparent',
                    color: form.subject === opt ? 'var(--white)' : 'var(--grey-lt)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    transition: 'all 0.15s'
                  }}>
                    <input type="radio" name="subject" value={opt}
                      checked={form.subject === opt}
                      onChange={e => set('subject', e.target.value)}
                      style={{ display: 'none' }} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label className="field__label">Message *</label>
              <textarea rows={6} value={form.message}
                onChange={e => set('message', e.target.value)}
                placeholder="What would you like to share?" />
            </div>

            <button type="submit" className="btn-primary"
              disabled={submitting || !form.message.trim()}>
              {submitting ? 'Sending...' : 'Send message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
