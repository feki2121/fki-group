import { getSolutions } from '@/lib/solutions'
import { SolutionCard } from '@/components/ui/solution-card'

export async function SolutionsSection() {
  const solutions = await getSolutions()

  return (
    <section className="solutions-section" id="solutions" aria-labelledby="solutions-title">
      <div className="solutions-inner">
        <header className="solutions-heading">
          <p className="solutions-eyebrow">Notre savoir-faire</p>
          <h2 id="solutions-title">Des solutions adaptées à votre entreprise</h2>
          <p className="solutions-subtitle">
            Découvrez nos logiciels professionnels conçus pour faciliter la gestion de votre activité.
          </p>
        </header>
        <div className="solutions-grid">
          {solutions.map((solution) => <SolutionCard key={solution.slug} {...solution} />)}
        </div>
      </div>
    </section>
  )
}
