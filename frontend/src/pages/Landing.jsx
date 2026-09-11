import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero__eyebrow">Foremark · The Synexis Project</p>
          <div>
            <span className="hero__before">
              Before<span className="hero__before-period">:</span>
            </span>
            <span className="hero__underline" />
          </div>
          <p className="hero__sub">
            Record your perceptions<br />
            <strong style={{ color: 'var(--white)', fontStyle: 'normal', display: 'block', textAlign: 'center' }}>before</strong>
            the world confirms them.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', color: 'var(--grey-lt)', maxWidth: '560px', margin: '1.5rem auto 0', lineHeight: 1.8, textAlign: 'center', fontStyle: 'normal' }}>
            Foremark creates a timestamped record of dreams, visions, and anticipatory impressions. Submit your experience now. Return later to record what actually happened.
          </p>
          <div className="hero__actions">
            <Link to="/submit" style={{ display: 'inline-block', padding: '0.85rem 2.5rem', borderRadius: '4px', background: 'var(--violet)', color: 'var(--white)', fontWeight: 500, letterSpacing: '0.04em' }}>
              Record an Experience
            </Link>
            <Link to="/followup" style={{ display: 'inline-block', padding: '0.85rem 2rem', borderRadius: '4px', border: '1px solid var(--border)', color: 'var(--grey-lt)', letterSpacing: '0.04em' }}>
              Submit Follow-up
            </Link>
          </div>
        </div>
      </section>

      {/* Greater purpose section */}
      <div className="proof">
        <div className="container--wide">
          <div className="proof__inner" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1.25rem' }}>
            <p style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', textAlign: 'center', width: '100%', lineHeight: 1.5 }}>
              Have you ever had a dream, vision, or impression that seemed to predict something before it happened?
            </p>
            <p className="proof__text" style={{ lineHeight: 1.8 }}>
              <strong style={{ color: 'var(--white)', fontSize: '1.1em', display: 'block', marginBottom: '0.5rem' }}>You are not alone.</strong>
              Anticipatory experiences have been reported across every culture and era of recorded history. There has never been a reliable way to prove that a report preceded the event it described. Foremark changes that.
            </p>
            <p className="proof__text" style={{ lineHeight: 1.8 }}>
              Every submission receives a <strong style={{ color: 'var(--white)' }}>cryptographic timestamp</strong> from a trusted third-party authority at the moment of intake, before any review. Your record is sealed the instant you submit.
            </p>
            <p className="proof__text" style={{ lineHeight: 1.8, fontStyle: 'italic', color: 'var(--white)', opacity: 0.85 }}>
              Your submission is being studied seriously, with the goal of making a real difference. For the first time, the infrastructure exists to find out if you were right. We hear you. We believe you.
            </p>
          </div>
        </div>
      </div>

      {/* Founding contributor callout */}
      <div style={{ background: 'linear-gradient(135deg, rgba(139,124,248,0.06) 0%, rgba(201,168,76,0.04) 100%)', borderTop: '1px solid rgba(139,124,248,0.15)', borderBottom: '1px solid rgba(139,124,248,0.15)', padding: '3.5rem 0' }}>
        <div className="container--wide">
          <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
              Founding Phase
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'var(--white)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
              Become a <em style={{ color: 'var(--gold)' }}>Founding Contributor.</em>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1.25rem', textAlign: 'left' }}>
              Foremark is in its founding phase. The experiences submitted now anchor the archive's scientific foundation. Every founding contributor is acknowledged collectively, with consent, in all future publications and reports.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '2rem', textAlign: 'left' }}>
              Your submission helps build the scientific foundation for a new field of inquiry. Founding contributors are a deliberate group: practitioners, researchers, and serious dreamers who understand why this record matters. Foremark is a Synexis Project initiative investigating whether anticipatory human experiences can provide early warning of geophysical and large-scale events.

If you keep an existing dream journal, Foremark gives your practice immutable proof. A cryptographic record that you knew before the world did.


            </p>
            <Link to="/submit" style={{ display: 'inline-block', padding: '0.85rem 2rem', borderRadius: '4px', border: '1px solid rgba(201,168,76,0.4)', color: 'var(--gold)', fontSize: '0.88rem', letterSpacing: '0.06em', fontFamily: 'var(--font-mono)' }}>
              JOIN AS FOUNDING CONTRIBUTOR
            </Link>
          </div>
        </div>
      </div>

      {/* How it works */}
      <section className="what">
        <div className="container--wide">
          <p className="label">How it works</p>
          <div className="what__grid" style={{ marginTop: '2rem' }}>
            <div className="what__item">
              <p className="what__item-label">01. Submit</p>
              <p className="what__item-text">Describe your experience. Your record is cryptographically timestamped the moment you submit.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">02. Save your code</p>
              <p className="what__item-text">You receive a unique response code. Save it. It is the only way to link a future event back to this record.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">03. Link the event</p>
              <p className="what__item-text">If a related event occurs, return with your code. Your follow-up is also timestamped, completing the provenance chain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What Foremark records */}
      <section className="what" style={{ paddingTop: '3rem' }}>
        <div className="container--wide">
          <p className="label">What Foremark records</p>
          <div className="what__grid">
            <div className="what__item">
              <p className="what__item-label">Dreams</p>
              <p className="what__item-text">Vivid or recurring imagery that seemed to anticipate a future event.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Waking visions</p>
              <p className="what__item-text">Spontaneous visual impressions or sudden knowing received while fully awake.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Somatic impressions</p>
              <p className="what__item-text">Bodily sensations that preceded an event without a clear rational cause. Unease, urgency, heaviness.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Emotional foreknowledge</p>
              <p className="what__item-text">A strong sense of knowing that arrived before any confirming information. Grief, dread, relief.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Symbolic impressions</p>
              <p className="what__item-text">Imagery whose meaning may only become clear after a subsequent event. Submit it anyway.</p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Structured practice</p>
              <p className="what__item-text">Impressions from remote viewing, meditation, dream reentry, or intentional precognitive inquiry.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
