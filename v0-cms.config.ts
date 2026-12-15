import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const categories = [
  'Communication',
  'Événementiel',
  'Création de contenu',
  'Vidéo',
  'Branding',
  'Supports print',
  'Réseaux sociaux',
  'Affiches',
  'Publicité',
  'Prévention',
] as const

export default defineConfig({
  collections: {
    productions: defineCollection({
      label: 'Réalisations',
      schema: z.object({
        title: z.string().min(1),
        order: z.number().int().nonnegative(),
        org: fields.textarea(),
        img: fields.image().optional(),
        backImg: fields.image().optional(),
        document: z.string().optional(),
        layout: z.enum(['portrait', 'landscape']).default('portrait'),
        categories: z.array(z.enum(categories)).min(1),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    experiences: defineCollection({
      label: 'Expériences professionnelles',
      schema: z.object({
        title: z.string().min(1),
        order: z.number().int().nonnegative(),
        org: fields.textarea(),
        sub: z.string(),
        period: z.string(),
        intro: fields.textarea().optional(),
        missions: z.array(z.string().min(1)).min(1),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
