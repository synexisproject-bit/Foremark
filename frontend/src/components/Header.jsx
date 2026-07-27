import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <div className="container--wide">
        <div className="header__inner">
          <Link to="/" className="header__logo">
            Foremark<span>.</span>
          </Link>
          <nav className="header__nav">
            <Link to="/submit">Record an Experience</Link>
            <Link to="/followup">Submit Follow-up</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
