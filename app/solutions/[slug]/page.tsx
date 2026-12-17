import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { ProductDetail } from '@/components/sections/product-detail'
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp'
import { getSolutionBySlug, getSolutions } from '@/lib/solutions'

type SolutionPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const solutions = await getSolutions()
  return solutions.map((solution) => ({ slug: solution.slug }))
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params
  const solution = await getSolutionBySlug(slug)

  if (!solution) return { title: 'Solution introuvable | FKI GROUP' }

  return {
    title: `${solution.title} | FKI GROUP`,
    description: solution.description,
  }
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { slug } = await params
  const solution = await getSolutionBySlug(slug)

  if (!solution) notFound()

  return (
    <>
      <Header />
      <ProductDetail solution={solution} />
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
