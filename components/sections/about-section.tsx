import { getAboutSection } from '@/lib/company-content'

export async function AboutSection() {
  const about = await getAboutSection()
  if (!about) return null

  return (
    <section className="about-section" id="apropos" aria-labelledby="about-title">
      <div className="about-inner">
        <div className="about-heading">
          <p className="about-eyebrow">À propos de FKI GROUP</p>
          <h2 id="about-title">{about.title}</h2>
        </div>
        <div className="about-copy">
          <p>{about.description}</p>
        </div>
      </div>
    </section>
  )
}
