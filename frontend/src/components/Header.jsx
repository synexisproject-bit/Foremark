import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'ja', label: 'JP', name: '日本語', flag: '🇯🇵' },
  { code: 'id', label: 'ID', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'tl', label: 'TL', name: 'Tagalog', flag: '🇵🇭' },
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const current = i18n.language?.slice(0, 2) || 'en'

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
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', marginLeft: '0.5rem', borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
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
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                    borderRadius: '3px',
                    color: current === lang.code ? 'var(--white)' : 'var(--grey)',
                    background: current === lang.code ? 'rgba(139,124,248,0.15)' : 'transparent',
                    transition: 'all 0.15s'
                  }}
                >
                  {lang.flag} {lang.label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
