import { ArrowDownRight, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function IntroSection() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Partenaire digital · Tunisie</p>
            <h1 id="hero-title">Le numérique,<br />pensé <span>pour avancer.</span></h1>
            <p className="hero-description">
              Nous concevons des solutions logicielles utiles, élégantes et durables pour accompagner les organisations dans leur évolution.
            </p>
            <Link className="hero-link" href="#expertises">
              Découvrir nos expertises <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><span>SOFTWARE</span><span>ENGINEERING</span></div>
            <div className="art-caption"><span className="status-dot" /> DIGITAL CRAFT · TUNISIA</div>
            <ArrowDownRight className="art-arrow" size={30} strokeWidth={1.25} />
          </div>
        </div>
        <div className="hero-bottom">
          <span>INGÉNIERIE LOGICIELLE &amp; SOLUTIONS DIGITALES</span>
          <span>FKI GROUP · TUNISIE</span>
        </div>
      </section>
      <section className="intro-strip" id="expertises" aria-label="Notre approche">
        <p>De l’idée au produit, nous donnons forme aux outils qui font avancer votre activité.</p>
        <span>STRATÉGIE · CONCEPTION · DÉVELOPPEMENT</span>
      </section>
    </>
  )
}
