import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    menu: defineCollection({
      label: 'Speisekarte',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        subtitle: z.string().optional(),
        group: z.enum(['speisen', 'getraenke']),
        order: z.number().int(),
        note: fields.textarea().optional(),
        items: z
          .array(
            z.object({
              number: z.string().min(1),
              name: z.string().min(1),
              description: z.string().optional(),
              allergens: z.string().optional(),
              size: z.string().optional(),
              price: z.number().nonnegative(),
              spicy: z.boolean().optional(),
              vegetarian: z.boolean().optional(),
            }),
          )
          .default([]),
      }),
    }),
  },
})
