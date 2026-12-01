import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bilingualText = z.object({
  fr: z.string(),
  en: z.string(),
});

const bilingualList = z.object({
  fr: z.array(z.string()).default([]),
  en: z.array(z.string()).default([]),
});

const imageItem = z.union([
  z.string(),
  z.object({
    src: z.string(),
    alt_fr: z.string().optional(),
    alt_en: z.string().optional(),
  }),
]);

const externalCardSchema = z.object({
  url: z.string().url(),
  label: bilingualText.optional(),
  summary: bilingualText.optional(),
  fetchMetadata: z.boolean().default(true),
});

const pdfResourceSchema = z.object({
  path: z.string(),
  label: bilingualText,
});

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/experiences' }),
  schema: z.object({
    order: z.number().default(99),
    date: bilingualText,
    title: bilingualText,
    organization: z.string().optional(),
    context: bilingualText,
    description: bilingualText,
    highlights: bilingualList.optional(),
    technologies: z.array(z.string()).default([]),
    languages: z.array(z.string()).default([]),
    images: z.array(imageItem).default([]),
    externalCard: externalCardSchema.optional(),
    links: z
      .object({
        github: z.string().url().optional(),
        demo: z.string().url().optional(),
        website: z.string().url().optional(),
      })
      .optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().default(99),
    featured: z.boolean().default(true),
    date: bilingualText,
    title: bilingualText,
    context: bilingualText,
    summary: bilingualText,
    description: bilingualText,
    technologies: z.array(z.string()).default([]),
    languages: z.array(z.string()).default([]),
    images: z.array(imageItem).default([]),
    links: z
      .object({
        github: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .optional(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/education' }),
  schema: z.object({
    order: z.number().default(99),
    date: bilingualText,
    degree: bilingualText,
    school: z.string(),
    location: z.string().optional(),
    specialty: bilingualText.optional(),
    description: bilingualText.optional(),
    highlights: bilingualList.optional(),
    externalCard: externalCardSchema.optional(),
    pdf: pdfResourceSchema.optional(),
  }),
});

export const collections = { experiences, education, projects };
