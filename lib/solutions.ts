import { cms } from '@/lib/cms'

export async function getSolutions() {
  const entries = await cms.getEntries('solutions')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}

export type Solution = Awaited<ReturnType<typeof getSolutions>>[number]

export async function getSolutionBySlug(slug: string) {
  const solutions = await getSolutions()
  return solutions.find((solution) => solution.slug === slug)
}
