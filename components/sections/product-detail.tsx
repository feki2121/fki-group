import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ProductInfoCard } from '@/components/ui/product-info-card'
import { ProductCtas } from '@/components/ui/product-ctas'
import { ProductScreenshot } from '@/components/ui/product-screenshot'
import type { Solution } from '@/lib/solutions'

const placeholderScreenshot = '/images/software-preview-placeholder.png'

type ProductDetailProps = {
  solution: Solution
}

export function ProductDetail({ solution }: ProductDetailProps) {
  const mainScreenshot = solution.mainScreenshot || placeholderScreenshot
  const hasMainScreenshot = Boolean(solution.mainScreenshot)
  const galleryScreenshots = [
    solution.additionalScreenshotOne,
    solution.additionalScreenshotTwo,
  ]

  return (
    <main className="product-detail-page">
      <div className="product-detail-inner">
        <nav className="product-breadcrumbs" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#solutions">Solutions</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{solution.title}</span>
        </nav>

        <section className="product-detail-hero" aria-labelledby="product-title">
          <div className="product-detail-copy">
            <p className="product-detail-eyebrow">Solution logicielle · FKI GROUP</p>
            <h1 id="product-title">{solution.title}</h1>
            <p className="product-detail-description">{solution.description}</p>
            <ProductCtas />
          </div>
          <ProductScreenshot
            src={mainScreenshot}
            alt={hasMainScreenshot ? `Capture d’écran principale de ${solution.title}` : `Aperçu générique provisoire de ${solution.title}; capture réelle à venir`}
            caption={hasMainScreenshot ? 'Capture principale' : 'Aperçu provisoire — capture réelle à venir'}
            featured
            priority
          />
        </section>

        <section className="product-overview" aria-label={`Détails de ${solution.title}`}>
          <ProductInfoCard
            title="Problèmes résolus"
            items={solution.problems ?? []}
            emptyMessage="Informations à compléter par FKI GROUP."
          />
          <ProductInfoCard
            title="Fonctionnalités principales"
            items={solution.features}
            emptyMessage="Les fonctionnalités seront précisées prochainement."
          />
          <ProductInfoCard
            title="Bénéfices pour les entreprises"
            items={solution.benefits ?? []}
            emptyMessage="Informations à compléter par FKI GROUP."
          />
        </section>

        <section className="product-gallery" aria-labelledby="product-gallery-title">
          <div className="product-section-heading">
            <p>Interface du logiciel</p>
            <h2 id="product-gallery-title">Captures d’écran</h2>
            <span>Les visuels provisoires seront remplacés lorsque les captures réelles seront disponibles.</span>
          </div>
          <div className="product-gallery-grid">
            {galleryScreenshots.map((screenshot, index) => (
              <ProductScreenshot
                key={`gallery-${index}`}
                src={screenshot || placeholderScreenshot}
                alt={screenshot ? `Capture additionnelle de ${solution.title}` : `Aperçu provisoire ${index + 1} de ${solution.title}`}
                caption={screenshot ? 'Capture additionnelle' : 'Capture réelle à venir'}
              />
            ))}
          </div>
        </section>

        <section className="product-faq" aria-labelledby="product-faq-title">
          <div className="product-section-heading">
            <p>Besoin d’en savoir plus ?</p>
            <h2 id="product-faq-title">Questions fréquentes</h2>
          </div>
          {solution.faqs?.length ? (
            <div className="product-faq-list">
              {solution.faqs.map((faq, index) => (
                <details className="product-faq-item" key={`${faq.question}-${index}`}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          ) : (
            <p className="product-pending-note">Les réponses seront ajoutées lorsque les informations auront été confirmées par FKI GROUP.</p>
          )}
        </section>

        {solution.technicalInfo?.length > 0 && (
          <section className="product-technical" aria-labelledby="product-technical-title">
            <h2 id="product-technical-title">Informations techniques</h2>
            <ul>{solution.technicalInfo.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </section>
        )}

        <section className="product-bottom-cta" aria-label="Demander des informations sur cette solution">
          <div>
            <p>Votre projet, vos besoins</p>
            <h2>Échangeons autour de votre projet.</h2>
          </div>
          <ProductCtas />
        </section>

        <Link className="product-back-link" href="/#solutions">
          <ArrowLeft aria-hidden="true" size={16} /> Retour aux solutions
        </Link>
      </div>
    </main>
  )
}
