export default function Footer() {
  return (
    <footer className="footer">
      <div className="container--wide">
        <div className="footer__inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} The Synexis Project · Foremark is a Synexis Project initiative
          </p>
          <div className="footer__links">
            <a href="https://synexisproject.org" target="_blank" rel="noreferrer">synexisproject.org</a>
            <a href="mailto:research@synexisproject.org">Contact</a>
            <a href="https://osf.io/8hvf6" target="_blank" rel="noreferrer">OSF</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
