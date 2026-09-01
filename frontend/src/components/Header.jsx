import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', flag: '🇺🇸', c1: '#3C3B6E', c2: '#B22234' },
  { code: 'es', label: 'ES', name: 'Español', flag: '🇪🇸', c1: '#AA151B', c2: '#F1BF00' },
  { code: 'ja', label: 'JP', name: '日本語', flag: '🇯🇵', c1: '#BC002D', c2: '#DDDDDD' },
  { code: 'id', label: 'ID', name: 'Indonesia', flag: '🇮🇩', c1: '#CE1126', c2: '#CCCCCC' },
  { code: 'tl', label: 'TL', name: 'Tagalog', flag: '🇵🇭', c1: '#0038A8', c2: '#CE1126' },
]

const isWindows = typeof navigator !== 'undefined' && navigator.userAgent.includes('Windows')

function LangDot({ c1, c2 }) {
  return (
    <span style={{
      display: 'inline-block',
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      background: `linear-gradient(to right, ${c1} 50%, ${c2} 50%)`,
      marginRight: '4px',
      verticalAlign: 'middle',
      flexShrink: 0,
      border: '1px solid rgba(255,255,255,0.15)',
      boxSizing: 'border-box'
    }} />
  )
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const current = i18n.language?.slice(0, 2) || 'en'

  const langPicker = (
    <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
      {LANGUAGES.map(lang => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          title={lang.name}
          style={{
            border: 'none',
            padding: '0.2rem 0.4rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            borderRadius: '3px',
            color: current === lang.code ? 'var(--white)' : 'var(--grey)',
            background: current === lang.code ? 'rgba(139,124,248,0.15)' : 'transparent',
            transition: 'all 0.15s',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {isWindows
            ? <LangDot c1={lang.c1} c2={lang.c2} />
            : <span style={{ marginRight: '3px', fontSize: '0.85rem', lineHeight: 1 }}>{lang.flag}</span>
          }
          {lang.label}
        </button>
      ))}
    </div>
  )

  return (
    <header className="header">
      <div className="container--wide">
        <div className="header__inner">
          <Link to="/" className="header__logo">
            Foremark<span>.</span>
          </Link>
          <nav className="header__nav">
            <Link to="/submit">{t('nav.record')}</Link>
            <Link to="/followup">{t('nav.followup')}</Link>
            <Link to="/about">{t('nav.about')}</Link>
            <Link to="/contact">{t('nav.contact')}</Link>
            <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '1rem', marginLeft: '0.5rem' }}>
              {langPicker}
            </div>
          </nav>
          {/* Language picker always visible on mobile */}
          <div className="header__lang-mobile">
            {langPicker}
          </div>
        </div>
      </div>
    </header>
  )
}
