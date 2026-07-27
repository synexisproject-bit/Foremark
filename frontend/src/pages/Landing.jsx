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

      <div className="proof">
        <div className="container--wide">
          <div className="proof__inner" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1.5rem' }}>
            <p style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic', letterSpacing: 0, textAlign: 'center', width: '100%', lineHeight: 1.5 }}>
                Have you ever had a dream, vision, or impression that seemed to predict something before it happened?
              </p>
            <p className="proof__text" style={{ lineHeight: 1.9 }}>
              Foremark is built for that moment. It is a structured research archive that lets you record precognitive and anticipatory experiences, dreams, waking visions, somatic impressions, emotional foreknowledge, with <strong style={{ color: 'var(--white)' }}>cryptographic proof</strong> that your record existed before any associated event was publicly known. Built on the NEXA 2.0 field specification developed by the Institute of Noetic Sciences, Foremark extends that foundation with trusted timestamping, a human review process, and multilingual access, filling the gap between personal experience and verifiable scientific record. If you have been looking for somewhere to bring what you perceived, this is that place.
            </p>
            <p className="proof__text">
              Every submission receives an <strong style={{ color: 'var(--white)' }}>RFC 3161 cryptographic timestamp</strong> from a trusted third-party authority at the moment of intake, before any human review, establishing a verifiable record that your submission preceded any associated event.
            </p>
          </div>
        </div>
      </div>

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
                Imagery or metaphor that carried meaning which may become clear after a subsequent event, even if the connection is not yet apparent. Submit symbolic experiences: pattern recognition across a large archive may reveal correlations that individual interpretation cannot.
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
