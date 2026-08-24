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
            before the world confirms them.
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
          <div className="proof__inner" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1.5rem' }}>
            <p style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', textAlign: 'center', width: '100%', lineHeight: 1.5 }}>
              Have you ever had a dream, vision, or impression that seemed to predict something before it happened?
            </p>
            <p className="proof__text" style={{ lineHeight: 1.9 }}>
              You are not alone. Anticipatory experiences have been reported across every culture and era of recorded history. Science has long struggled to study them rigorously — not because they do not occur, but because there has never been a reliable way to prove that a report preceded the event it described.
            </p>
            <p className="proof__text" style={{ lineHeight: 1.9 }}>
              Foremark changes that. Every submission receives a <strong style={{ color: 'var(--white)' }}>cryptographic RFC 3161 timestamp</strong> from a trusted third-party authority at the moment of intake, before any human review. This creates a verifiable record that your experience was documented before any associated event was publicly known. Built on the NEXA 2.0 field specification developed by the Institute of Noetic Sciences, Foremark extends that foundation with trusted timestamping and multilingual access — filling the gap between personal experience and verifiable scientific record.
            </p>
            <p className="proof__text" style={{ lineHeight: 1.9, color: 'var(--grey-lt)' }}>
              Your contribution matters. Not just to The Synexis Project — but to a field of inquiry that has waited a very long time for the infrastructure to take it seriously.
            </p>
          </div>
        </div>
      </div>

      {/* Founding contributor callout */}
      <div style={{ background: 'linear-gradient(135deg, rgba(139,124,248,0.06) 0%, rgba(201,168,76,0.04) 100%)', borderTop: '1px solid rgba(139,124,248,0.15)', borderBottom: '1px solid rgba(139,124,248,0.15)', padding: '3.5rem 0' }}>
        <div className="container--wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
                Founding Phase
              </p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: 'var(--white)', lineHeight: 1.2, marginBottom: '0' }}>
                Become a<br /><em style={{ color: 'var(--gold)' }}>Founding Contributor.</em>
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '0.95rem', color: 'var(--grey-lt)', lineHeight: 1.9, marginBottom: '1.25rem' }}>
                Foremark is in its founding phase. The experiences submitted now will anchor the archive's scientific foundation. Every founding contributor is acknowledged collectively — never individually without consent — in all future publications, reports, and presentations produced from this data.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--grey-lt)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                You are not just submitting a dream. You are helping build the evidentiary foundation for a new field of inquiry. Founding contributors are a small, deliberate group — practitioners, researchers, and serious dreamers who understand why this record matters.
              </p>
              <Link to="/submit" style={{ display: 'inline-block', padding: '0.85rem 2rem', borderRadius: '4px', border: '1px solid rgba(201,168,76,0.4)', color: 'var(--gold)', fontSize: '0.88rem', letterSpacing: '0.06em', fontFamily: 'var(--font-mono)' }}>
                JOIN AS FOUNDING CONTRIBUTOR
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <section className="what">
        <div className="container--wide">
          <p className="label">How it works</p>
          <div className="what__grid" style={{ marginTop: '2rem' }}>
            <div className="what__item">
              <p className="what__item-label">Submit</p>
              <p className="what__item-text">
                Describe your experience in detail. The moment you submit, your record receives a cryptographic timestamp, so you will have proof of your record before any event or review occurs.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Save your code</p>
              <p className="what__item-text">
                Your record is sealed with a timestamp the moment you submit. Save your unique response code. It is the only way to return and link a related event to your original submission. No code, no link.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Link the event</p>
              <p className="what__item-text">
                If a related event occurs, return with your response code. Your follow-up receives its own timestamp, completing the T1 to T2 provenance chain.
              </p>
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
              <p className="what__item-text">
                Vivid or recurring dream imagery that seemed to anticipate or describe a future event.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Waking visions</p>
              <p className="what__item-text">
                Spontaneous visual impressions, intrusive imagery, or sudden knowing received while fully awake.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Somatic impressions</p>
              <p className="what__item-text">
                Bodily sensations that may correlate to an upcoming event, or that preceded an event without a clear rational cause. For example: unease, urgency, heaviness, or other somatic impressions.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Emotional foreknowledge</p>
              <p className="what__item-text">
                A strong sense of knowing that may correlate to an upcoming event, or that arrived before any confirmatory information. Examples include grief, dread, foreboding, or a strong sense of relief.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Symbolic impressions</p>
              <p className="what__item-text">
                Imagery or metaphor that carried meaning which may become clear after a subsequent event. Submit symbolic experiences: pattern recognition across a large archive may reveal correlations that individual interpretation cannot.
              </p>
            </div>
            <div className="what__item">
              <p className="what__item-label">Structured practice</p>
              <p className="what__item-text">
                Impressions received during remote viewing, meditation, dream reentry, or intentional precognitive inquiry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
