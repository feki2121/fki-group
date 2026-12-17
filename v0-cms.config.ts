import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const solutionSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(8),
  icon: z.enum(['commercial', 'finance', 'cabinet', 'interventions', 'voting', 'custom']),
  features: z.array(z.string().min(2)).length(3),
  problems: z.array(z.string().min(2)).optional().default([]),
  benefits: z.array(z.string().min(2)).optional().default([]),
  mainScreenshot: fields.image().optional(),
  additionalScreenshotOne: fields.image().optional(),
  additionalScreenshotTwo: fields.image().optional(),
  technicalInfo: z.array(z.string().min(2)).optional().default([]),
  faqs: z.array(z.object({
    question: z.string().min(4),
    answer: z.string().min(4),
  })).optional().default([]),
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

const aboutSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(8),
  order: z.number().int().positive(),
  status: z.enum(['draft', 'published']).default('published'),
})

const advantageSchema = z.object({
  title: z.string().min(2),
  icon: z.enum(['personalized', 'expertise', 'performance', 'partnership', 'support', 'quality']),
  order: z.number().int().positive(),
  status: z.enum(['draft', 'published']).default('published'),
})

const processStepSchema = z.object({
  title: z.string().min(2),
  icon: z.enum(['analysis', 'design', 'development', 'support']),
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
    about: defineCollection({
      label: 'À propos',
      body: false,
      titleField: 'title',
      schema: aboutSchema,
    }),
    advantages: defineCollection({
      label: 'Pourquoi choisir FKI GROUP ?',
      body: false,
      titleField: 'title',
      schema: advantageSchema,
    }),
    process: defineCollection({
      label: 'Étapes de réalisation',
      body: false,
      titleField: 'title',
      schema: processStepSchema,
    }),
  },
})
