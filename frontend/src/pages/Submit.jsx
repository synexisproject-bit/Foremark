import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useTranslation } from 'react-i18next'

const API = import.meta.env.VITE_API_URL || 'https://foremark-api-650787689216.us-central1.run.app'

const STEPS = ['Consent', 'Experience', 'Timing', 'Event', 'Verification', 'About you']

const INITIAL = {
  consent_given: false, language_code: 'en',
  experience_category: 'precognitive_anticipatory',
  experience_subcategories: [],
  narrative_text: '', life_impact_scale: null,
  manifestation_types: [], consciousness_state: '', intensity_scale: null,
  concrete_symbolic_scale: null, certainty_scale: null,
  experience_date: '', experience_time: '',
  experience_timezone: '', experience_time_confidence: '',
  submitter_location_precision: '', submitter_location_country: '',
  submitter_location_state: '', submitter_location_city: '',
  perceived_location_type: '', perceived_location_description: '',
  timeframe_indicated: '', timeframe_type: '',
  event_occurred: '', event_description: '',
  event_category: '', event_date: '', event_time: '',
  event_timezone: '', event_location_precision: '',
  event_location_country: '', event_anticipated: '',
  impact_types: [], perceived_scale: '',
  told_others: '', shared_before_event: '',
  witness_count: '', has_documentation: '',
  documentation_types: [], submission_reason: '',
  age: '', gender: '', education_years: '',
  country_of_residence: '', us_state: '', media_use_consent: ''
}

function ScaleField({ label, hint, value, onChange, minLabel, maxLabel }) {
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      {hint && <p className="field__hint">{hint}</p>}
      <div className="scale-group" style={{ marginTop: '0.5rem' }}>
        {[1,2,3,4,5].map(n => (
          <button key={n} type="button"
            className={`scale-btn${value === n ? ' active' : ''}`}
            onClick={() => onChange(n)}>{n}</button>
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
          <label key={opt.value} className="radio-item">
            <input type="radio" name={name} value={opt.value}
              checked={value === opt.value}
              onChange={e => onChange(e.target.value)} />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  )
}

function CheckboxField({ label, options, value, onChange }) {
  function toggle(val) {
    onChange(value.includes(val) ? value.filter(v => v !== val) : [...value, val])
  }
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      <div className="checkbox-group">
        {options.map(opt => (
          <label key={opt.value} className="checkbox-item">
            <input type="checkbox" checked={value.includes(opt.value)}
              onChange={() => toggle(opt.value)} />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  )
}

export default function Submit() {
  const { t, i18n } = useTranslation()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ ...INITIAL, language_code: i18n.language?.slice(0,2) || 'en' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function set(key, val) { setForm(f => ({ ...f, [key]: val })) }

  const stepLabels = t('submit.steps', { returnObjects: true })

  // Helper to build option arrays from translation keys
  function opts(keys, prefix) {
    return keys.map(k => ({ value: k, label: t(`${prefix}.${k}`, { defaultValue: k }) }))
  }

  const consciousnessOpts = [
    'Normal waking','Light sleep','Lucid dream','Non-lucid dream',
    'Hypnagogia','Hypnopompia','Sleep paralysis','OBE',
    'Meditation','Deep relaxation','Other'
  ].map(k => ({ value: k, label: t(`submit.experience.consciousness_opts.${k}`, { defaultValue: k }) }))

  const manifestOpts = [
    'Dream','Waking vision','Auditory impression','Bodily sensation',
    'Emotional foreknowledge','Symbolic imagery','Remote viewing / structured practice','Other'
  ].map(k => ({ value: k, label: t(`submit.experience.manifest_opts.${k}`, { defaultValue: k }) }))

  const tzOpts = [
    'Eastern (ET)','Central (CT)','Mountain (MT)','Pacific (PT)',
    'Alaska (AKT)','Hawaii (HST)','UTC','Other'
  ].map(k => ({ value: k, label: t(`submit.timing.tz_opts.${k}`, { defaultValue: k }) }))

  const confOpts = ['Exact','Approximate','Estimated','Unknown']
    .map(k => ({ value: k, label: t(`submit.timing.confidence_opts.${k}`, { defaultValue: k }) }))

  const locPrecOpts = ['Country only','State or Province','City','Prefer not to say']
    .map(k => ({ value: k, label: t(`submit.timing.location_precision_opts.${k}`, { defaultValue: k }) }))

  const percTypeOpts = ['Specific place','General region','Symbolic or non-specific','Unknown']
    .map(k => ({ value: k, label: t(`submit.timing.perceived_type_opts.${k}`, { defaultValue: k }) }))

  const ynnsOpts = ['Yes','No','Not sure']
    .map(k => ({ value: k, label: t(`submit.event.timeframe_opts.${k}`, { defaultValue: k }) }))

  const ynOpts = ['Yes','No']
    .map(k => ({ value: k, label: t(`submit.verification.told_opts.${k}`, { defaultValue: k }) }))

  const ynnaOpts = ['Yes','No','Not applicable']
    .map(k => ({ value: k, label: t(`submit.verification.shared_opts.${k}`, { defaultValue: k }) }))

  const tfTypeOpts = [
    'Specific date','Date range','Month and year','Season and year',
    'Relative window (e.g. within a week)'
  ].map(k => ({ value: k, label: t(`submit.event.timeframe_type_opts.${k}`, { defaultValue: k }) }))

  const evCatOpts = [
    'Geophysical (earthquake, flood, tsunami, volcanic)','Infrastructure / technological',
    'Human-social / political','Personal','Other'
  ].map(k => ({ value: k, label: t(`submit.event.event_cat_opts.${k}`, { defaultValue: k }) }))

  const impactOpts = [
    'Ground shaking / earthquake','Flooding','Tsunami','Volcanic activity','Wildfire',
    'Explosion','Aircraft incident','Infrastructure failure','Mass casualty event',
    'Political violence','Death of individual','Economic disruption',
    'Environmental contamination','Symbolic / unclear','Other'
  ].map(k => ({ value: k, label: t(`submit.event.impact_opts.${k}`, { defaultValue: k }) }))

  const scaleOpts = [
    'Individual','Small group','Building or local','City','Regional',
    'National','International','Global','Unknown'
  ].map(k => ({ value: k, label: t(`submit.event.scale_opts.${k}`, { defaultValue: k }) }))

  const docTypeOpts = [
    'Journal or diary','Email','Text message','Social media post',
    'Audio or video recording','Other'
  ].map(k => ({ value: k, label: t(`submit.verification.doc_types_opts.${k}`, { defaultValue: k }) }))

  const genderOpts = ['Female','Male','Non-binary','Prefer to self-describe','Prefer not to say']
    .map(k => ({ value: k, label: t(`submit.demographics.gender_opts.${k}`, { defaultValue: k }) }))

  const mediaOpts = ['Yes','No']
    .map(k => ({ value: k, label: t(`submit.demographics.media_opts.${k}`, { defaultValue: k }) }))

  async function handleSubmit() {
    setSubmitting(true); setError(null)
    try {
      const payload = { ...form }
      Object.keys(payload).forEach(k => { if (payload[k] === '') payload[k] = null })
      if (payload.age) payload.age = parseInt(payload.age); else payload.age = null
      if (payload.education_years) payload.education_years = parseInt(payload.education_years); else payload.education_years = null
      if (payload.witness_count) payload.witness_count = parseInt(payload.witness_count); else payload.witness_count = null
      if (!payload.experience_date) payload.experience_date = null
      if (!payload.event_date) payload.event_date = null
      const res = await axios.post(`${API}/submit`, payload)
      navigate('/success', { state: res.data })
    } catch (err) {
      const detail = err.response?.data?.detail
      if (typeof detail === 'string') setError(detail)
      else if (Array.isArray(detail)) setError(detail.map(d => d.msg).join(', '))
      else setError(t('submit.error_generic'))
      setSubmitting(false)
    }
  }

  const steps = [
    // Step 0 — Consent
    <div key="consent">
      <div className="form-card">
        <p className="form-section-title">{t('submit.consent.section_title')}</p>
        <div style={{ fontSize: '0.88rem', color: 'var(--grey-lt)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          <p style={{ marginBottom: '1.2rem' }}><strong style={{ color: 'var(--white)' }}>Title:</strong> {t('submit.consent.study_title')}</p>
          <p style={{ marginBottom: '1.2rem' }}><strong style={{ color: 'var(--white)' }}>PI:</strong> {t('submit.consent.pi')}</p>
          {['purpose','procedures','timestamp','data','confidentiality','risks','benefits','costs','data_use','participation'].map(k => (
            <div key={k}>
              <p style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                {t(`submit.consent.${k}_heading`)}
              </p>
              <p style={{ marginBottom: '1.2rem', lineHeight: 1.8 }}>{t(`submit.consent.${k}_text`)}</p>
              {k === 'procedures' && (
                <p style={{ marginBottom: '1.2rem', lineHeight: 1.8, color: 'var(--grey-lt)', fontSize: '0.88rem', padding: '0.75rem', background: 'rgba(139,124,248,0.06)', borderRadius: '4px', border: '1px solid var(--border)' }}>
                  {t('submit.consent.procedures_note')}
                </p>
              )}
            </div>
          ))}
        </div>
        <label className="checkbox-item" style={{ alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={form.consent_given}
            onChange={e => set('consent_given', e.target.checked)}
            style={{ width: 'auto', marginTop: '3px', accentColor: 'var(--violet)' }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--white)', lineHeight: 1.6 }}>
            {t('submit.consent.checkbox')}
          </span>
        </label>
      </div>
    </div>,

    // Step 1 — Experience
    <div key="experience">
      <div className="form-card">
        <p className="form-section-title">{t('submit.experience.section_title')}</p>
        <div className="field">
          <label className="field__label">{t('submit.experience.narrative_label')} *</label>
          <p className="field__hint">{t('submit.experience.narrative_hint')}</p>
          <textarea rows={8} style={{ marginTop: '0.5rem' }}
            value={form.narrative_text}
            onChange={e => set('narrative_text', e.target.value)}
            placeholder={t('submit.experience.narrative_placeholder')} />
        </div>
        <CheckboxField label={t('submit.experience.manifest_label')}
          options={manifestOpts} value={form.manifestation_types}
          onChange={v => set('manifestation_types', v)} />
        <div className="field">
          <label className="field__label">{t('submit.experience.consciousness_label')}</label>
          <div className="radio-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {consciousnessOpts.map(opt => (
              <label key={opt.value} className="radio-item">
                <input type="radio" name="consciousness_state" value={opt.value}
                  checked={form.consciousness_state === opt.value}
                  onChange={e => set('consciousness_state', e.target.value)} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
        <ScaleField label={t('submit.experience.intensity_label')} hint={t('submit.experience.intensity_hint')}
          value={form.intensity_scale} onChange={v => set('intensity_scale', v)}
          minLabel={t('submit.experience.min_minimal')} maxLabel={t('submit.experience.max_overwhelming')} />
        <ScaleField label={t('submit.experience.concrete_label')} hint={t('submit.experience.concrete_hint')}
          value={form.concrete_symbolic_scale} onChange={v => set('concrete_symbolic_scale', v)}
          minLabel={t('submit.experience.min_symbolic')} maxLabel={t('submit.experience.max_concrete')} />
        <ScaleField label={t('submit.experience.certainty_label')} hint={t('submit.experience.certainty_hint')}
          value={form.certainty_scale} onChange={v => set('certainty_scale', v)}
          minLabel={t('submit.experience.min_uncertain')} maxLabel={t('submit.experience.max_certain')} />
        <ScaleField label={t('submit.experience.impact_label')}
          value={form.life_impact_scale} onChange={v => set('life_impact_scale', v)}
          minLabel={t('submit.experience.min_negative')} maxLabel={t('submit.experience.max_positive')} />
      </div>
    </div>,

    // Step 2 — Timing
    <div key="timing">
      <div className="form-card">
        <p className="form-section-title">{t('submit.timing.section_title')}</p>
        <div className="field__row">
          <div className="field">
            <label className="field__label">{t('submit.timing.date_label')} *</label>
            <input type="date" value={form.experience_date} onChange={e => set('experience_date', e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label">{t('submit.timing.time_label')}</label>
            <input type="time" value={form.experience_time} onChange={e => set('experience_time', e.target.value)} />
          </div>
        </div>
        <RadioField label={t('submit.timing.tz_label')} name="tz" options={tzOpts}
          value={form.experience_timezone} onChange={v => set('experience_timezone', v)} />
        <RadioField label={t('submit.timing.confidence_label')} name="tc" options={confOpts}
          value={form.experience_time_confidence} onChange={v => set('experience_time_confidence', v)} />
        <RadioField label={t('submit.timing.location_precision_label')} name="lp" options={locPrecOpts}
          value={form.submitter_location_precision} onChange={v => set('submitter_location_precision', v)} />
        {form.submitter_location_precision && form.submitter_location_precision !== 'Prefer not to say' && (
          <div className="field">
            <label className="field__label">{t('submit.timing.country_label')}</label>
            <input type="text" value={form.submitter_location_country}
              onChange={e => set('submitter_location_country', e.target.value)} />
          </div>
        )}
        {['State or Province','City'].includes(form.submitter_location_precision) && (
          <div className="field">
            <label className="field__label">{t('submit.timing.state_label')}</label>
            <input type="text" value={form.submitter_location_state}
              onChange={e => set('submitter_location_state', e.target.value)} />
          </div>
        )}
        {form.submitter_location_precision === 'City' && (
          <div className="field">
            <label className="field__label">{t('submit.timing.city_label')}</label>
            <input type="text" value={form.submitter_location_city}
              onChange={e => set('submitter_location_city', e.target.value)} />
          </div>
        )}
        <RadioField label={t('submit.timing.perceived_type_label')} name="plt" options={percTypeOpts}
          value={form.perceived_location_type} onChange={v => set('perceived_location_type', v)} />
        {['Specific place','General region'].includes(form.perceived_location_type) && (
          <div className="field">
            <label className="field__label">{t('submit.timing.perceived_desc_label')}</label>
            <input type="text" value={form.perceived_location_description}
              onChange={e => set('perceived_location_description', e.target.value)} />
          </div>
        )}
      </div>
    </div>,

    // Step 3 — Event
    <div key="event">
      <div className="form-card">
        <p className="form-section-title">{t('submit.event.section_title')}</p>
        <RadioField label={t('submit.event.timeframe_label')} name="ti" options={ynnsOpts}
          value={form.timeframe_indicated} onChange={v => set('timeframe_indicated', v)} required />
        {form.timeframe_indicated === 'Yes' && (
          <RadioField label={t('submit.event.timeframe_type_label')} name="tt" options={tfTypeOpts}
            value={form.timeframe_type} onChange={v => set('timeframe_type', v)} />
        )}
        <RadioField label={t('submit.event.occurred_label')} name="eo" options={ynnsOpts}
          value={form.event_occurred} onChange={v => set('event_occurred', v)} required />
        {form.event_occurred === 'Yes' && (
          <>
            <div className="field">
              <label className="field__label">{t('submit.event.event_desc_label')}</label>
              <textarea rows={4} value={form.event_description}
                onChange={e => set('event_description', e.target.value)}
                placeholder={t('submit.event.event_desc_placeholder')} />
            </div>
            <RadioField label={t('submit.event.event_cat_label')} name="ec" options={evCatOpts}
              value={form.event_category} onChange={v => set('event_category', v)} />
            <div className="field__row">
              <div className="field">
                <label className="field__label">{t('submit.event.event_date_label')}</label>
                <input type="date" value={form.event_date} onChange={e => set('event_date', e.target.value)} />
              </div>
              <div className="field">
                <label className="field__label">{t('submit.event.event_time_label')}</label>
                <input type="time" value={form.event_time} onChange={e => set('event_time', e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label className="field__label">{t('submit.event.event_location_label')}</label>
              <input type="text" value={form.event_location_country}
                onChange={e => set('event_location_country', e.target.value)} />
            </div>
            <RadioField label={t('submit.event.anticipated_label')} name="ea" options={ynnsOpts}
              value={form.event_anticipated} onChange={v => set('event_anticipated', v)} />
          </>
        )}
        <CheckboxField label={t('submit.event.impact_label')}
          options={impactOpts} value={form.impact_types}
          onChange={v => set('impact_types', v)} />
        <RadioField label={t('submit.event.scale_label')} name="ps" options={scaleOpts}
          value={form.perceived_scale} onChange={v => set('perceived_scale', v)} required />
      </div>
    </div>,

    // Step 4 — Verification
    <div key="verification">
      <div className="form-card">
        <p className="form-section-title">{t('submit.verification.section_title')}</p>
        <RadioField label={t('submit.verification.told_label')} name="to" options={ynOpts}
          value={form.told_others} onChange={v => set('told_others', v)} />
        <RadioField label={t('submit.verification.shared_label')} name="sbe" options={ynnaOpts}
          value={form.shared_before_event} onChange={v => set('shared_before_event', v)} />
        <RadioField label={t('submit.verification.has_doc_label')} name="hd" options={ynOpts}
          value={form.has_documentation} onChange={v => set('has_documentation', v)} />
        {form.has_documentation === 'Yes' && (
          <CheckboxField label={t('submit.verification.doc_types_label')}
            options={docTypeOpts} value={form.documentation_types}
            onChange={v => set('documentation_types', v)} />
        )}
        <div className="field">
          <label className="field__label">{t('submit.verification.reason_label')}</label>
          <textarea rows={3} value={form.submission_reason}
            onChange={e => set('submission_reason', e.target.value)} />
        </div>
      </div>
    </div>,

    // Step 5 — Demographics
    <div key="demographics">
      <div className="form-card">
        <p className="form-section-title">
          {t('submit.demographics.section_title')}
          {" "}<span style={{ color: 'var(--grey)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', textTransform: 'none', letterSpacing: 0 }}>({t('submit.demographics.section_sub')})</span>
        </p>
        <div className="field__row">
          <div className="field">
            <label className="field__label">{t('submit.demographics.age_label')}</label>
            <input type="number" min="18" max="120" value={form.age}
              onChange={e => set('age', e.target.value)} />
          </div>
          <div className="field">
            <label className="field__label">{t('submit.demographics.education_label')}</label>
            <input type="number" min="0" max="30" value={form.education_years}
              onChange={e => set('education_years', e.target.value)} />
          </div>
        </div>
        <RadioField label={t('submit.demographics.gender_label')} name="gender" options={genderOpts}
          value={form.gender} onChange={v => set('gender', v)} />
        <div className="field">
          <label className="field__label">{t('submit.demographics.country_label')}</label>
          <input type="text" value={form.country_of_residence}
            onChange={e => set('country_of_residence', e.target.value)} />
        </div>
        {form.country_of_residence?.toLowerCase().includes('united states') && (
          <div className="field">
            <label className="field__label">{t('submit.demographics.state_label')}</label>
            <input type="text" value={form.us_state}
              onChange={e => set('us_state', e.target.value)} />
          </div>
        )}
        <RadioField label={t('submit.demographics.media_label')} name="muc" options={mediaOpts}
          value={form.media_use_consent} onChange={v => set('media_use_consent', v)} />
        {error && <p className="field__error" style={{ marginTop: '1rem' }}>{error}</p>}
      </div>
    </div>,
  ]

  const canNext = [
    form.consent_given,
    form.narrative_text?.trim().length > 19,
    form.experience_date,
    true, true, true,
  ]

  return (
    <section className="form-page">
      <div className="container">
        <div className="form-page__header">
          <h1 className="form-page__title">{t('submit.title')}</h1>
          <p className="form-page__sub">{t('submit.sub')}</p>
        </div>
        <div className="step-progress">
          {STEPS.map((s, i) => (
            <div key={s} className={`step-dot${i === step ? ' active' : i < step ? ' done' : ''}`} />
          ))}
          <span className="step-label">{Array.isArray(stepLabels) ? stepLabels[step] : STEPS[step]}</span>
        </div>
        {steps[step]}
        <div className="form-nav">
          {step > 0
            ? <button className="btn-ghost" onClick={() => setStep(s => s - 1)}>{t('submit.back')}</button>
            : <span />
          }
          {step < STEPS.length - 1
            ? <button className="btn-primary" onClick={() => setStep(s => s + 1)} disabled={!canNext[step]}>
                {t('submit.continue')}
              </button>
            : <button className="btn-primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? t('submit.submitting') : t('submit.submit')}
              </button>
          }
        </div>
      </div>
    </section>
  )
}
