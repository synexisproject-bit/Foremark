import { Link } from 'react-router-dom'

const faqs = [
  { section: "About Foremark", items: [
    { q: "What is Foremark?", a: "Foremark is a structured archive for recording precognitive and anticipatory experiences, dreams, waking visions, somatic impressions, emotional foreknowledge, and other pre-event perceptions, before any associated real-world event is publicly known. Every submission is automatically timestamped using RFC 3161 at the exact moment of submission, creating a verifiable third-party-certified record that your experience was documented before any related event occurred." },
    { q: "Who created Foremark?", a: "Foremark is a research initiative of The Synexis Project, an independent nonprofit research umbrella founded by Joseph C. Tulloss. It operates as a data collection instrument for Project Sentinel, a geophysical hazard precognition research program. The Synexis Project is a member of the IRVA Research Unit (IRU)." },
    { q: "How does Foremark relate to IONS NEXA?", a: "The Institute of Noetic Sciences (IONS) operates the Noetic EXperiences Archive (NEXA), led by Principal Investigator Helane Wahbeh, ND, MCR. Foremark follows the NEXA 2.0 Precognitive / Anticipatory field specification closely, ensuring compatibility with the IONS archive for potential future research collaboration. Foremark extends NEXA by adding cryptographic timestamping and a human review queue. The Synexis Project has access to the IONS NEXA dataset and is actively exploring a formal data-sharing relationship with IONS." },
    { q: "Is Foremark affiliated with IONS?", a: "Foremark is not an official IONS product. It is an independent instrument developed by The Synexis Project that follows IONS NEXA field specifications and maintains compatibility with IONS research standards. Any future data-sharing arrangement with IONS would be formalized through a separate agreement." },
    { q: "What is Project Sentinel?", a: "Project Sentinel is The Synexis Project core research initiative investigating whether precognitive and anticipatory human experiences can serve as early indicators of geophysical hazard events such as earthquakes, tsunamis, and volcanic activity. It uses Global Consciousness Project (GCP) infrastructure alongside structured human experience submissions collected through Foremark." },
  ]},
  { section: "What you can submit", items: [
    { q: "What kinds of experiences can I submit?", a: "Foremark accepts any precognitive or anticipatory experience regardless of how it manifested, including dreams, waking visions, auditory impressions, bodily sensations, emotional foreknowledge, symbolic imagery, and impressions received during structured practices such as remote viewing or meditation. The defining characteristic is temporal: the experience arrived before any confirming event was publicly known." },
    { q: "Does the experience need to have been confirmed by a real event?", a: "No. Submitting before any related event occurs is the entire point. Foremark is designed to collect experiences prospectively. If a related event later occurs, you can return with your response code and submit a follow-up that links the event to your original timestamped record." },
    { q: "What if my experience was just a dream and probably means nothing?", a: "Submit it anyway. The scientific value of a precognitive archive depends on collecting all experiences, not just the ones that feel significant in retrospect. Self-selection bias is one of the main methodological problems in this field. Foremark is built to capture the full distribution of experiences, including ones that never correspond to any event." },
    { q: "Can I submit an experience that happened weeks or months ago?", a: "Yes, though the scientific value is stronger for experiences submitted before any related event is known. The RFC 3161 timestamp will record the date of your submission, not the date of the experience, that distinction is preserved in the data." },
    { q: "I had an experience during a remote viewing session. Can I submit that?", a: "Yes. Foremark explicitly includes impressions received during structured practices such as remote viewing, meditation, and intentional precognitive inquiry. Please describe the context of the session in your narrative." },
  ]},
  { section: "Timestamping and proof", items: [
    { q: "What is RFC 3161 timestamping?", a: "RFC 3161 is the international standard for trusted timestamping. When you submit, Foremark computes a cryptographic hash of your submission and sends it to FreeTSA.org, a publicly trusted Timestamp Authority. FreeTSA returns a digitally signed token binding your submission to the exact moment in time. This token is issued by a third party and can be verified by anyone. It cannot be backdated or altered." },
    { q: "Why does the timestamp matter scientifically?", a: "The central methodological challenge in precognition research is provenance: how do you prove an experience actually preceded the event it describes, rather than being constructed after the fact? RFC 3161 timestamping provides cryptographic pre-event proof, the same class of mechanism used in legal and financial contexts to establish that a document existed before a given date." },
    { q: "What is a response code?", a: "Your response code is a unique identifier in the format FM-YYYYMM-XXXX issued at the moment of submission. Save it somewhere safe. It is the only way to submit a follow-up linking a subsequent event to your original timestamped record." },
    { q: "What is the T1 to T2 provenance chain?", a: "T1 is the timestamp of your original submission, before any related event was known. T2 is the timestamp of your follow-up, after you report a related event occurred. Together these two cryptographically verified timestamps create an immutable record showing your experience was documented before the event, and that the event linkage was made after it." },
  ]},
  { section: "Privacy and data", items: [
    { q: "Is my submission anonymous?", a: "Yes. Foremark does not require an account, name, or email address. Your response code is the only identifier linking you to your submission. Demographic information is optional and used only for aggregate research reporting." },
    { q: "What happens to my data?", a: "Your data is kept indefinitely for research by The Synexis Project. Anonymous data may be shared with research partners. No personally identifying information will be included in any shared dataset. You may request removal at any time by contacting research@synexisproject.org with your response code." },
    { q: "Will my experience appear in publications?", a: "Individual experiences will not be published in identifiable form. Aggregated, anonymized data may appear in research manuscripts or public reports. If you consent to anonymous use in educational materials, your experience may be quoted with all identifying details removed." },
  ]},
  { section: "Participation", items: [
    { q: "Who can participate?", a: "Anyone 18 years of age or older may participate. Foremark is currently available in English, with additional languages coming soon." },
    { q: "How long does it take?", a: "Approximately 10 to 15 minutes for a full submission. You can skip optional fields for a shorter experience." },
    { q: "Can I submit more than one experience?", a: "Yes. Each submission is a separate entry with its own response code. Please submit one experience per entry." },
    { q: "Is there any compensation?", a: "No. Participation is entirely voluntary with no financial compensation." },
    { q: "Is this a crisis support service?", a: "No. Foremark is a scientific research archive. If you are experiencing a mental health crisis, please contact the 988 Suicide and Crisis Lifeline (call or text 988 in the US) or your local emergency services." },
    { q: "I have a question not answered here.", a: "Contact us at research@synexisproject.org. We read every message." },
  ]},
]

export default function About() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: '4rem' }}>
        <div className="container">
          <p className="hero__eyebrow">About Foremark</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 300, color: 'var(--white)', lineHeight: 1.15, marginBottom: '1.5rem' }}>
            A prospective archive for<br />
            <span style={{ color: 'var(--gold)' }}>pre-event human perception.</span>
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--grey-lt)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.8 }}>
            Foremark is a structured research instrument for recording precognitive and
            anticipatory experiences with cryptographic proof that the record existed
            before any associated event was publicly known.
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 0', borderTop: '1px solid var(--border)', background: 'var(--dark)' }}>
        <div className="container--wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <p className="label" style={{ marginBottom: '1rem' }}>The science</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 300, color: 'var(--white)', marginBottom: '1.5rem', lineHeight: 1.3 }}>
                What is a noetic experience?
              </h2>
              <p style={{ color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
                A noetic experience is one in which a person receives information or perceives
                something beyond the conventional boundaries of space and time. These experiences
                are more common than is often acknowledged and have been reported across every
                culture and era of recorded history.
              </p>
              <p style={{ color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
                They include precognitive dreams, waking visions, emotional foreknowledge,
                mind-to-mind communication, and other anomalous perceptions. The Institute of
                Noetic Sciences (IONS) has been systematically collecting these experiences
                through the Noetic EXperiences Archive (NEXA) under the direction of
                Dr. Helane Wahbeh.
              </p>
              <p style={{ color: 'var(--grey-lt)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                Foremark focuses specifically on the <em style={{ color: 'var(--white)' }}>precognitive and anticipatory</em> subset
                and adds cryptographic pre-event proof, a layer that standard archives have
                not previously provided.
              </p>
            </div>
            <div>
              <p className="label" style={{ marginBottom: '1rem' }}>The research context</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 300, color: 'var(--white)', marginBottom: '1.5rem', lineHeight: 1.3 }}>
                Project Sentinel
              </h2>
              <p style={{ color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
                Foremark feeds into Project Sentinel, The Synexis Project core research
                initiative investigating whether precognitive human experiences can serve as
                early indicators of geophysical hazard events including earthquakes, tsunamis,
                and volcanic activity.
              </p>
              <p style={{ color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                Project Sentinel uses a multi-modal approach: structured human experience
                submissions collected through Foremark, combined with continuous monitoring
                of the Global Consciousness Project (GCP) data stream and geophysical
                correlation analysis in Google BigQuery.
              </p>
              <a href="https://synexisproject.org" target="_blank" rel="noreferrer"
                style={{ display: 'inline-block', padding: '0.75rem 1.5rem', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--grey-lt)', fontSize: '0.88rem', letterSpacing: '0.04em' }}>
                Learn more at synexisproject.org
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 0' }}>
        <div className="container--wide">
          <p className="label" style={{ marginBottom: '1rem' }}>Frequently asked questions</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 300, color: 'var(--white)', marginBottom: '3rem' }}>
            Everything you need to know.
          </h2>
          {faqs.map(section => (
            <div key={section.section} style={{ marginBottom: '3.5rem' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                {section.section}
              </p>
              <div>
                {section.items.map((item, i) => (
                  <details key={i} style={{ borderBottom: '1px solid var(--border)', padding: '1.25rem 0' }}>
                    <summary style={{ cursor: 'pointer', fontSize: '0.98rem', color: 'var(--white)', fontWeight: 400, listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                      {item.q}
                      <span style={{ color: 'var(--gold)', fontSize: '1.2rem', flexShrink: 0 }}>+</span>
                    </summary>
                    <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--grey-lt)', lineHeight: 1.8, paddingRight: '2rem' }}>
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 0', borderTop: '1px solid var(--border)', background: 'var(--dark)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 300, color: 'var(--white)', marginBottom: '1rem' }}>
            Ready to record?
          </h2>
          <p style={{ color: 'var(--grey-lt)', marginBottom: '2rem', fontSize: '0.95rem' }}>
            Your submission is timestamped the moment you submit.
          </p>
          <Link to="/submit" style={{ display: 'inline-block', padding: '0.85rem 2.5rem', borderRadius: '4px', background: 'var(--violet)', color: 'var(--white)', fontWeight: 500, letterSpacing: '0.04em' }}>
            Record an experience
          </Link>
        </div>
      </section>
    </>
  )
}
