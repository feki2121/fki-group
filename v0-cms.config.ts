import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

const solutionSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(8),
  icon: z.enum(['commercial', 'finance', 'cabinet', 'interventions', 'voting', 'custom']),
  features: z.array(z.string().min(2)).length(3),
  order: z.number().int().positive(),
  status: z.enum(['draft', 'published']).default('published'),
})

const serviceSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(8),
  icon: z.enum(['web', 'desktop', 'mobile', 'custom', 'maintenance', 'support', 'hosting', 'consulting']),
  category: z.enum(['development', 'support']),
  order: z.number().int().positive(),
  status: z.enum(['draft', 'published']).default('published'),
})

export default defineConfig({
  collections: {
    solutions: defineCollection({
      label: 'Solutions',
      body: false,
      titleField: 'title',
      schema: solutionSchema,
    }),
    services: defineCollection({
      label: 'Services informatiques',
      body: false,
      titleField: 'title',
      schema: serviceSchema,
    }),
  },
})
