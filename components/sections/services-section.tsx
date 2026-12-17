import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ServiceCard, ServiceHighlight } from '@/components/ui/service-card'
import { getServices } from '@/lib/services'

export async function ServicesSection() {
  const services = await getServices()
  const developmentServices = services.filter((service) => service.category === 'development')
  const supportServices = services.filter((service) => service.category === 'support')

  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-inner">
        <header className="services-heading">
          <p className="services-eyebrow">Développement &amp; accompagnement</p>
          <h2 id="services-title">Nos services informatiques</h2>
          <p>De la première idée aux outils du quotidien, nous développons des solutions pensées pour votre activité.</p>
        </header>

        <div className="services-grid">
          {developmentServices.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>

        <div className="service-support-panel">
          <div className="service-support-intro">
            <p className="service-support-eyebrow">À vos côtés, dans la durée</p>
            <h3>Un accompagnement qui continue après la mise en ligne.</h3>
            <Link href="#contact" className="service-contact-link">
              Discutons de votre projet <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <ul className="service-support-list" aria-label="Services d’accompagnement">
            {supportServices.map((service) => <ServiceHighlight key={service.slug} service={service} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
