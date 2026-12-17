import Link from 'next/link'
import { getAboutSection } from '@/lib/company-content'
import { getSolutions } from '@/lib/solutions'
import { siteConfig } from '@/lib/site-config'

const footerNavigation = [
  { label: 'À propos', href: '/#apropos' },
  { label: 'Pourquoi FKI GROUP ?', href: '/#why-title' },
  { label: 'Nos solutions', href: '/#solutions' },
  { label: 'Nos services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
]

export async function Footer() {
  const [about, solutions] = await Promise.all([getAboutSection(), getSolutions()])

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner footer-grid">
        <div className="footer-brand-block">
          <Link className="footer-brand" href="/" aria-label="FKI GROUP — accueil">FKI GROUP</Link>
          <p className="footer-tagline">Solutions Informatiques</p>
          <p className="footer-description">
            {about?.description ?? 'Solutions logicielles professionnelles adaptées aux entreprises.'}
          </p>
          <div className="footer-social-links" aria-label="Réseaux sociaux">
            {siteConfig.socialLinks.facebook ? (
              <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer">Facebook</a>
            ) : (
              <span>Facebook <small>à configurer</small></span>
            )}
            {siteConfig.socialLinks.linkedin ? (
              <a href={siteConfig.socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            ) : (
              <span>LinkedIn <small>à configurer</small></span>
            )}
          </div>
        </div>

        <nav className="footer-column" aria-label="Navigation de pied de page">
          <h2>Navigation</h2>
          <ul>
            {footerNavigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-column" aria-label="Solutions FKI GROUP">
          <h2>Solutions</h2>
          <ul>
            {solutions.map((solution) => (
              <li key={solution.slug}><Link href={`/solutions/${solution.slug}`}>{solution.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="footer-column footer-contact-column">
          <h2>Contact</h2>
          <ul>
            <li><span>Téléphone</span><span>{siteConfig.contact.phone}</span></li>
            <li><span>WhatsApp</span><span>{siteConfig.contact.whatsapp}</span></li>
            <li><span>Email</span><span>{siteConfig.contact.email}</span></li>
            <li><span>Lieu</span><span>{siteConfig.contact.location}</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2027 FKI GROUP. Tous droits réservés.</p>
        <span>Solutions Informatiques</span>
      </div>
    </footer>
  )
}
