import { cms } from '@/lib/cms'

export async function getAboutSection() {
  const entries = await cms.getEntries('about')
  const entry = entries
    .filter((item) => item.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)[0]

  return entry ? { slug: entry.slug, ...entry.data } : null
}

export async function getAdvantages() {
  const entries = await cms.getEntries('advantages')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}

export async function getProcessSteps() {
  const entries = await cms.getEntries('process')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ slug: entry.slug, ...entry.data }))
}
