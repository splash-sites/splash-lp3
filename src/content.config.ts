import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      // Title da aba/Google (ate 60 caracteres). Sem ele, usa o title do artigo.
      seoTitle: z.string().max(60).optional(),
      description: z.string().max(160),
      targetKeyword: z.string(),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      author: z.string().default('Selso Pacheco'),
      category: z.string(),
      readingMinutes: z.number().int().positive(),
      relatedService: z.enum(['/criacao-de-sites', '/landing-pages', '/sites-institucionais', '/sistemas-sob-medida']),
      image: image(),
      imageAlt: z.string(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
