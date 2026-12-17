import { cms } from '@/lib/cms'

export async function getSolutions() {
  const entries = await cms.getEntries('solutions')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}
