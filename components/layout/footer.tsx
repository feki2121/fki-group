import Link from 'next/link'

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <Link className="footer-brand" href="/">FKI GROUP</Link>
        <p>Solutions informatiques conçues en Tunisie, pensées pour demain.</p>
        <span className="footer-location">TUNISIE · 2026</span>
      </div>
    </footer>
  )
}
