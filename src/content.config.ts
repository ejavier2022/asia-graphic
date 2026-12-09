import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every journal entry is a small Markdown file in the photos/ folder,
// sitting next to its photo. See README.md for the format.
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './photos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      image: image(),
      alt: z.string().optional(),
      location: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { journal };
