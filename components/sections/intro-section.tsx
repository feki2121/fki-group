import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const capabilities = ['Gestion', 'Stock', 'Facturation', 'Finance', 'Clients']

export function IntroSection() {
  return (
    <>
      <section className="hero dashboard-hero" aria-labelledby="hero-title">
        <div className="hero-inner dashboard-inner">
          <div className="hero-copy dashboard-copy">
            <p className="eyebrow dashboard-eyebrow"><span className="eyebrow-line" /> Solutions logicielles · Tunisie</p>
            <h1 id="hero-title">Digitalisez votre entreprise avec <span>FKI GROUP</span></h1>
            <p className="hero-description dashboard-description">
              Des solutions logicielles innovantes pour simplifier votre gestion, optimiser vos processus et accompagner votre croissance.
            </p>
            <div className="hero-actions">
              <Link className="hero-cta hero-cta-primary" href="#expertises">
                Découvrir nos solutions <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link className="hero-cta hero-cta-secondary" href="#contact">
                Demander une démonstration <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>
          <figure className="hero-product">
            <div className="hero-product-image">
              <Image
                src="/images/fki-dashboard-devices.png"
                alt="Ordinateur et tablette présentant un tableau de bord de gestion, de stock, de facturation, de finance et de clients"
                width={1280}
                height={853}
                priority
                sizes="(max-width: 760px) 100vw, 58vw"
              />
            </div>
            <figcaption className="hero-product-caption">
              <span className="product-caption-label">Une vue claire sur votre activité</span>
              <span className="product-caption-status"><span className="status-dot" /> Plateforme de gestion</span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-bottom dashboard-capabilities" id="expertises">
          <span className="capabilities-title">TOUT VOTRE QUOTIDIEN, MIEUX PILOTÉ</span>
          <ul aria-label="Fonctionnalités logicielles">
            {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
        </div>
      </section>
      <section className="intro-strip" aria-label="Notre approche">
        <p>De l’idée au produit, nous donnons forme aux outils qui font avancer votre activité.</p>
        <span>STRATÉGIE · CONCEPTION · DÉVELOPPEMENT</span>
      </section>
    </>
  )
}
