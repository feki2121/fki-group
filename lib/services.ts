import { cms } from '@/lib/cms'

export async function getServices() {
  const entries = await cms.getEntries('services')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}
