import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'https://foremark-api-650787689216.us-central1.run.app'

const STEPS = ['Consent', 'Experience', 'Timing', 'Event', 'Verification', 'About you']

const INITIAL = {
  consent_given: false,
  language_code: 'en',
  experience_category: 'precognitive_anticipatory',
  experience_subcategories: [],
  narrative_text: '',
  life_impact_scale: null,
  manifestation_types: [],
  intensity_scale: null,
  concrete_symbolic_scale: null,
  certainty_scale: null,
  experience_date: '',
  experience_time: '',
  experience_timezone: '',
  experience_time_confidence: '',
  submitter_location_precision: '',
  submitter_location_country: '',
  submitter_location_state: '',
  submitter_location_city: '',
  perceived_location_type: '',
  perceived_location_description: '',
  timeframe_indicated: '',
  timeframe_type: '',
  event_occurred: '',
  event_description: '',
  event_category: '',
  event_date: '',
  event_time: '',
  event_timezone: '',
  event_location_precision: '',
  event_location_country: '',
  event_anticipated: '',
  impact_types: [],
  perceived_scale: '',
  told_others: '',
  shared_before_event: '',
  witness_count: '',
  has_documentation: '',
  documentation_types: [],
  submission_reason: '',
  age: '',
  gender: '',
  education_years: '',
  country_of_residence: '',
  us_state: '',
  media_use_consent: '',
}

function ScaleField({ label, hint, value, onChange, min = 1, max = 5, minLabel, maxLabel }) {
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      {hint && <p className="field__hint">{hint}</p>}
      <div className="scale-group" style={{ marginTop: '0.5rem' }}>
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map(n => (
          <button key={n} type="button"
            className={`scale-btn${value === n ? ' active' : ''}`}
            onClick={() => onChange(n)}>
            {n}
          </button>
        ))}
      </div>
      {(minLabel || maxLabel) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--grey)' }}>{minLabel}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--grey)' }}>{maxLabel}</span>
        </div>
      )}
    </div>
  )
}

function RadioField({ label, name, options, value, onChange, required }) {
  return (
    <div className="field">
      <label className="field__label">{label}{required && ' *'}</label>
      <div className="radio-group">
        {options.map(opt => (
          <label key={opt} className="radio-item">
            <input type="radio" name={name} value={opt}
              checked={value === opt} onChange={e => onChange(e.target.value)} />
            {opt}
          </label>
        ))}
      </div>
    </div>
  )
}

function CheckboxField({ label, options, value, onChange }) {
  function toggle(opt) {
    onChange(value.includes(opt) ? value.filter(v => v !== opt) : [...value, opt])
  }
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      <div className="checkbox-group">
        {options.map(opt => (
          <label key={opt} className="checkbox-item">
            <input type="checkbox" checked={value.includes(opt)} onChange={() => toggle(opt)} />
            {opt}
          </label>
        ))}
      </div>
    </div>
  )
}

export default function Submit() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit() {
    setSubmitting(true)
    setError(null)
    try {
      const payload = { ...form }
      // Convert empty strings to null for all string fields
      Object.keys(payload).forEach(k => {
        if (payload[k] === '') payload[k] = null
      })
      if (payload.age) payload.age = parseInt(payload.age)
      else payload.age = null
      if (payload.education_years) payload.education_years = parseInt(payload.education_years)
      else payload.education_years = null
      if (payload.witness_count) payload.witness_count = parseInt(payload.witness_count)
      else payload.witness_count = null
      if (!payload.experience_date) payload.experience_date = null
      if (!payload.event_date) payload.event_date = null

      const res = await axios.post(`${API}/submit`, payload)
      navigate('/success', { state: res.data })
    } catch (err) {
      const detail = err.response?.data?.detail
      if (typeof detail === 'string') setError(detail)
      else if (Array.isArray(detail)) setError(detail.map(d => d.msg).join(', '))
      else setError('Submission failed. Please try again.')
      setSubmitting(false)
    }
  }

  const steps = [
    // Step 0, Consent
    <div key="consent">
      <div className="form-card">
        <p className="form-section-title">Consent &amp; Participation</p>
        <div style={{ fontSize: '0.88rem', color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          <p style={{ marginBottom: '1.2rem' }}><strong style={{ color: 'var(--white)' }}>Title:</strong> Foremark Precognitive Experience Archive</p>
          <p style={{ marginBottom: '1.2rem' }}><strong style={{ color: 'var(--white)' }}>Principal Investigator:</strong> Joseph C. Tulloss, The Synexis Project</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Purpose</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>This study collects specific and remarkable precognitive and anticipatory experiences, including dreams, waking visions, somatic impressions, emotional foreknowledge, and other pre-event perceptions, to support scientific research on human precognition. You must be 18 years of age or older to participate.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Procedures</p>
          <p style={{ marginBottom: '1rem', lineHeight: 1.8 }}>Your participation will take approximately 10 to 15 minutes. You will first select the category that best describes your experience, then describe it in your own words. You will then answer structured questions about its timing, location, characteristics, and any related outcomes. Some questions vary depending on the experience type selected. You may optionally upload documentation created before a related event occurred, provided it contains no identifying information. You will also answer optional questions about yourself, including how the experience affected you, whether others witnessed it, and basic demographic information. Please submit only one specific and remarkable experience per entry. Additional experiences may be submitted separately.</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8, color: 'var(--grey-lt)', fontSize: '0.88rem', padding: '0.75rem', background: 'rgba(139,124,248,0.06)', borderRadius: '4px', border: '1px solid var(--border)' }}>If you do not include identifying information in your response or uploaded materials, your submission will be fully anonymous. Your response code is the only identifier linking you to your record.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Cryptographic Timestamping</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>All submissions receive an RFC 3161 cryptographic timestamp from a trusted third-party Timestamp Authority at the moment of intake, before any human review. This establishes a verifiable, third-party-certified record that your submission existed before any associated event was publicly known. The timestamp is issued by FreeTSA.org and can be independently verified by any party using their public certificate.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>What Will Happen to the Data</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>Your data will be kept indefinitely for future research by The Synexis Project. Anonymous data may be shared with research partners, including academic institutions and organizations such as the Institute of Noetic Sciences, for future research studies. No personally identifying information will be included in any shared dataset.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Confidentiality</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>Your information will be stored on encrypted, access-controlled systems. Although we have made every effort to protect your identity, there is a minimal risk of loss of confidentiality inherent in any digital data collection system.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Risks</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>Risks are minimal. The primary risk is a minimal possibility of loss of confidentiality. There is no known psychological risk associated with describing a precognitive experience, though some participants may find recounting a significant experience emotionally activating.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Benefits</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>You may or may not benefit personally from participation. By contributing your experience, you may help advance scientific understanding of precognitive phenomena. You will not receive your individual results from any research conducted using the archive.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Costs</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>There is no cost to participate.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Data Use and Research Partnerships</p>
          <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>By consenting to participate, you acknowledge that The Synexis Project may make lawful use of your anonymized data for future research, collaboration with research partners, or public reporting of aggregated findings. Any data shared with third parties will be provided in anonymized form only.</p>

          <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>Participation</p>
          <p style={{ marginBottom: '0', lineHeight: 1.8 }}>Participation is entirely voluntary. You may withdraw at any time by contacting research@synexisproject.org with your response code. If you withdraw, your data will be retained in anonymous form unless you specifically request deletion using your response code.</p>
        </div>
        <label className="checkbox-item" style={{ alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={form.consent_given}
            onChange={e => set('consent_given', e.target.checked)}
            style={{ width: 'auto', marginTop: '3px', accentColor: 'var(--violet)' }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--white)', lineHeight: 1.6 }}>
            I have read and understood this consent form and agree to participate in the Foremark Precognitive Experience Archive.
          </span>
        </label>
      </div>
    </div>,

    // Step 1, Experience
    <div key="experience">
      <div className="form-card">
        <p className="form-section-title">Your experience</p>

        <div className="field">
          <label className="field__label">
            Please describe your experience in as much detail as possible. *
          </label>
          <p className="field__hint">
            Include imagery, emotions, sensory details, and anything that felt significant.
            Do not include names, addresses, or personally identifying information.
          </p>
          <textarea rows={8} style={{ marginTop: '0.5rem' }}
            value={form.narrative_text}
            onChange={e => set('narrative_text', e.target.value)}
            placeholder="Describe what you experienced…" />
        </div>

        <CheckboxField
          label="How did this experience manifest? (Select all that apply)"
          options={['Dream', 'Waking vision', 'Auditory impression', 'Bodily sensation', 'Emotional foreknowledge', 'Symbolic imagery', 'Remote viewing / structured practice', 'Other']}
          value={form.manifestation_types}
          onChange={v => set('manifestation_types', v)}
        />

        <ScaleField label="Intensity of the experience"
          hint="1 = minimal, 5 = overwhelming"
          value={form.intensity_scale}
          onChange={v => set('intensity_scale', v)}
          minLabel="Minimal" maxLabel="Overwhelming" />

        <ScaleField label="Concrete vs. symbolic"
          hint="1 = purely symbolic, 5 = fully concrete and literal"
          value={form.concrete_symbolic_scale}
          onChange={v => set('concrete_symbolic_scale', v)}
          minLabel="Purely symbolic" maxLabel="Fully concrete" />

        <ScaleField label="Certainty at the time"
          hint="How certain were you the experience was meaningful? 1 = not at all, 5 = completely certain"
          value={form.certainty_scale}
          onChange={v => set('certainty_scale', v)}
          minLabel="Not certain" maxLabel="Completely certain" />

        <ScaleField label="How has this experience affected your life?"
          value={form.life_impact_scale}
          onChange={v => set('life_impact_scale', v)}
          minLabel="Very negatively" maxLabel="Very positively" />
      </div>
    </div>,

    // Step 2, Timing & location
    <div key="timing">
      <div className="form-card">
        <p className="form-section-title">When and where</p>

        <div className="field__row">
          <div className="field">
            <label className="field__label">Date of experience *</label>
            <input type="date" value={form.experience_date}
              onChange={e => set('experience_date', e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label">Time <span>(if known)</span></label>
            <input type="time" value={form.experience_time}
              onChange={e => set('experience_time', e.target.value)} />
          </div>
        </div>

        <RadioField label="Time zone" name="tz"
          options={['Eastern (ET)', 'Central (CT)', 'Mountain (MT)', 'Pacific (PT)', 'Alaska (AKT)', 'Hawaii (HST)', 'UTC', 'Other']}
          value={form.experience_timezone}
          onChange={v => set('experience_timezone', v)} />

        <RadioField label="How confident are you about the time?" name="tc"
          options={['Exact', 'Approximate', 'Estimated', 'Unknown']}
          value={form.experience_time_confidence}
          onChange={v => set('experience_time_confidence', v)} />

        <RadioField label="Your location at the time of the experience" name="lp"
          options={['Country only', 'State or Province', 'City', 'Prefer not to say']}
          value={form.submitter_location_precision}
          onChange={v => set('submitter_location_precision', v)} />

        {form.submitter_location_precision && form.submitter_location_precision !== 'Prefer not to say' && (
          <div className="field">
            <label className="field__label">Country</label>
            <input type="text" value={form.submitter_location_country}
              onChange={e => set('submitter_location_country', e.target.value)}
              placeholder="e.g. United States" />
          </div>
        )}

        {['State or Province', 'City'].includes(form.submitter_location_precision) && (
          <div className="field">
            <label className="field__label">State or Province</label>
            <input type="text" value={form.submitter_location_state}
              onChange={e => set('submitter_location_state', e.target.value)} />
          </div>
        )}

        {form.submitter_location_precision === 'City' && (
          <div className="field">
            <label className="field__label">City</label>
            <input type="text" value={form.submitter_location_city}
              onChange={e => set('submitter_location_city', e.target.value)} />
          </div>
        )}

        <RadioField label="Did the experience appear to refer to a specific location?" name="plt"
          options={['Specific place', 'General region', 'Symbolic or non-specific', 'Unknown']}
          value={form.perceived_location_type}
          onChange={v => set('perceived_location_type', v)} />

        {['Specific place', 'General region'].includes(form.perceived_location_type) && (
          <div className="field">
            <label className="field__label">Describe that location</label>
            <input type="text" value={form.perceived_location_description}
              onChange={e => set('perceived_location_description', e.target.value)}
              placeholder="e.g. coastal city, mountainous region…" />
          </div>
        )}
      </div>
    </div>,

    // Step 3, Event
    <div key="event">
      <div className="form-card">
        <p className="form-section-title">Associated event</p>

        <RadioField label="Did your experience suggest a specific timeframe for an event?" name="ti"
          options={['Yes', 'No', 'Not sure']}
          value={form.timeframe_indicated}
          onChange={v => set('timeframe_indicated', v)} required />

        {form.timeframe_indicated === 'Yes' && (
          <RadioField label="What type of timeframe?" name="tt"
            options={['Specific date', 'Date range', 'Month and year', 'Season and year', 'Relative window (e.g. within a week)']}
            value={form.timeframe_type}
            onChange={v => set('timeframe_type', v)} />
        )}

        <RadioField label="To your knowledge, has a related event occurred?" name="eo"
          options={['Yes', 'No', 'Not sure']}
          value={form.event_occurred}
          onChange={v => set('event_occurred', v)} required />

        {form.event_occurred === 'Yes' && (
          <>
            <div className="field">
              <label className="field__label">Describe the event</label>
              <textarea rows={4}
                value={form.event_description}
                onChange={e => set('event_description', e.target.value)}
                placeholder="Do not include names or identifying information." />
            </div>

            <RadioField label="Event category" name="ec"
              options={['Geophysical (earthquake, flood, tsunami, volcanic)', 'Infrastructure / technological', 'Human-social / political', 'Personal', 'Other']}
              value={form.event_category}
              onChange={v => set('event_category', v)} />

            <div className="field__row">
              <div className="field">
                <label className="field__label">Event date <span>(if known)</span></label>
                <input type="date" value={form.event_date}
                  onChange={e => set('event_date', e.target.value)} />
              </div>
              <div className="field">
                <label className="field__label">Event time <span>(if known)</span></label>
                <input type="time" value={form.event_time}
                  onChange={e => set('event_time', e.target.value)} />
              </div>
            </div>

            <div className="field">
              <label className="field__label">Event location country <span>(if known)</span></label>
              <input type="text" value={form.event_location_country}
                onChange={e => set('event_location_country', e.target.value)} />
            </div>

            <RadioField label="Was the event publicly anticipated or forecasted?" name="ea"
              options={['Yes', 'No', 'Not sure']}
              value={form.event_anticipated}
              onChange={v => set('event_anticipated', v)} />
          </>
        )}

        <CheckboxField
          label="What type of impact did your experience suggest? (Select all that apply)"
          options={['Ground shaking / earthquake', 'Flooding', 'Tsunami', 'Volcanic activity', 'Wildfire', 'Explosion', 'Aircraft incident', 'Infrastructure failure', 'Mass casualty event', 'Political violence', 'Death of individual', 'Economic disruption', 'Environmental contamination', 'Symbolic / unclear', 'Other']}
          value={form.impact_types}
          onChange={v => set('impact_types', v)}
        />

        <RadioField label="What scale did the experience appear to involve?" name="ps"
          options={['Individual', 'Small group', 'Building or local', 'City', 'Regional', 'National', 'International', 'Global', 'Unknown']}
          value={form.perceived_scale}
          onChange={v => set('perceived_scale', v)} required />
      </div>
    </div>,

    // Step 4, Verification
    <div key="verification">
      <div className="form-card">
        <p className="form-section-title">Verification & documentation</p>

        <RadioField label="Have you told anyone else about this experience?" name="to"
          options={['Yes', 'No']}
          value={form.told_others}
          onChange={v => set('told_others', v)} />

        <RadioField label="Was information about your experience shared with others before any related event occurred?" name="sbe"
          options={['Yes', 'No', 'Not applicable']}
          value={form.shared_before_event}
          onChange={v => set('shared_before_event', v)} />

        <RadioField label="Do you have documentation created before any related event? (e.g. a journal entry, email, or recording)" name="hd"
          options={['Yes', 'No']}
          value={form.has_documentation}
          onChange={v => set('has_documentation', v)} />

        {form.has_documentation === 'Yes' && (
          <CheckboxField
            label="What type of documentation?"
            options={['Journal or diary', 'Email', 'Text message', 'Social media post', 'Audio or video recording', 'Other']}
            value={form.documentation_types}
            onChange={v => set('documentation_types', v)}
          />
        )}

        <div className="field">
          <label className="field__label">Why are you submitting this experience? <span>(optional)</span></label>
          <textarea rows={3}
            value={form.submission_reason}
            onChange={e => set('submission_reason', e.target.value)}
            placeholder="In your own words…" />
        </div>
      </div>
    </div>,

    // Step 5, Demographics
    <div key="demographics">
      <div className="form-card">
        <p className="form-section-title">About you <span style={{ color: 'var(--grey)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', textTransform: 'none', letterSpacing: 0 }}>(all optional)</span></p>

        <div className="field__row">
          <div className="field">
            <label className="field__label">Age</label>
            <input type="number" min="18" max="120" value={form.age}
              onChange={e => set('age', e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label">Years of formal education</label>
            <input type="number" min="0" max="30" value={form.education_years}
              onChange={e => set('education_years', e.target.value)}
              placeholder="e.g. 16 = Bachelor's" />
          </div>
        </div>

        <RadioField label="Gender" name="gender"
          options={['Female', 'Male', 'Non-binary', 'Prefer to self-describe', 'Prefer not to say']}
          value={form.gender}
          onChange={v => set('gender', v)} />

        <div className="field">
          <label className="field__label">Country of residence</label>
          <input type="text" value={form.country_of_residence}
            onChange={e => set('country_of_residence', e.target.value)} />
        </div>

        {form.country_of_residence?.toLowerCase().includes('united states') && (
          <div className="field">
            <label className="field__label">US State</label>
            <input type="text" value={form.us_state}
              onChange={e => set('us_state', e.target.value)} />
          </div>
        )}

        <RadioField label="Do you agree to allow your experience to be used anonymously in Synexis Project media or educational materials?" name="muc"
          options={['Yes', 'No']}
          value={form.media_use_consent}
          onChange={v => set('media_use_consent', v)} />

        {error && <p className="field__error" style={{ marginTop: '1rem' }}>{error}</p>}
      </div>
    </div>,
  ]

  const canNext = [
    form.consent_given,
    form.narrative_text?.trim().length > 19,
    form.experience_date,
    true,
    true,
    true,
  ]

  return (
    <section className="form-page">
      <div className="container">
        <div className="form-page__header">
          <h1 className="form-page__title">Record an experience</h1>
          <p className="form-page__sub">
            All submissions are cryptographically timestamped before review.
          </p>
        </div>

        <div className="step-progress">
          {STEPS.map((s, i) => (
            <div key={s} className={`step-dot${i === step ? ' active' : i < step ? ' done' : ''}`} />
          ))}
          <span className="step-label">{STEPS[step]}</span>
        </div>

        {steps[step]}

        <div className="form-nav">
          {step > 0
            ? <button className="btn-ghost" onClick={() => setStep(s => s - 1)}>Back</button>
            : <span />
          }
          {step < STEPS.length - 1
            ? <button className="btn-primary" onClick={() => setStep(s => s + 1)}
                disabled={!canNext[step]}>
                Continue
              </button>
            : <button className="btn-primary" onClick={handleSubmit}
                disabled={submitting}>
                {submitting ? 'Submitting…' : 'Submit experience'}
              </button>
          }
        </div>
      </div>
    </section>
  )
}
