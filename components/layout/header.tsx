import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const navigation = [
  { label: 'Expertises', href: '/#solutions' },
  { label: 'Services', href: '/#services' },
  { label: 'À propos', href: '/#apropos' },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="FKI GROUP — accueil">
          <span className="brand-name">FKI GROUP</span>
          <span className="brand-tagline">SOLUTIONS INFORMATIQUES</span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-contact" href="/#contact">
            Parlons de votre projet <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
