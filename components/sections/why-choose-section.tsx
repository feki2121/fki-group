import { AdvantageCard } from '@/components/ui/advantage-card'
import { ProcessStep } from '@/components/ui/process-step'
import { getAdvantages, getProcessSteps } from '@/lib/company-content'

export async function WhyChooseSection() {
  const [advantages, steps] = await Promise.all([getAdvantages(), getProcessSteps()])

  return (
    <section className="why-section" aria-labelledby="why-title">
      <div className="why-inner">
        <header className="why-heading">
          <p className="why-eyebrow">Notre engagement</p>
          <h2 id="why-title">Pourquoi choisir FKI GROUP ?</h2>
        </header>
        <div className="advantages-grid">
          {advantages.map((advantage) => <AdvantageCard key={advantage.slug} advantage={advantage} />)}
        </div>
        <div className="process-panel">
          <div className="process-intro">
            <p>Une méthode claire</p>
            <h3>De l’analyse à l’accompagnement</h3>
          </div>
          <ol className="process-list">
            {steps.map((step) => <ProcessStep key={step.slug} step={step} />)}
          </ol>
        </div>
      </div>
    </section>
  )
}
