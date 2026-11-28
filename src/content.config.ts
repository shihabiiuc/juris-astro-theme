import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/**
 * Practice Areas — one MDX file per service in src/content/practice-areas/.
 * The file name becomes the URL slug: car-accident.mdx -> /practice-areas/car-accident/
 */
const practiceAreas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/practice-areas' }),
  schema: ({ image }) =>
    z.object({
      serviceName: z.string(),
      featuredImage: image(),
      featuredImageAlt: z.string(),
      /** Shown on the archive. Max 40 words (enforced at build time). */
      excerpt: z
        .string()
        .refine((s) => wordCount(s) <= 40, { message: 'Excerpt must be 40 words or fewer.' }),
      /** Meta description for SEO. Falls back to the excerpt. */
      seoDescription: z.string().optional(),
      /** Icon name from src/components/ui/Icon.astro */
      icon: z.string().default('scale'),
      /** Lower numbers appear first. */
      order: z.number().default(100),
      highlights: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

/**
 * Attorneys — one Markdown/MDX file per attorney in src/content/attorneys/.
 */
const attorneys = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/attorneys' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      photo: image(),
      photoAlt: z.string(),
      shortBio: z.string(),
      order: z.number().default(100),
      email: z.email().optional(),
      phone: z.string().optional(),
      linkedin: z.url().optional(),
      yearsOfExperience: z.number().optional(),
      practiceAreas: z.array(reference('practiceAreas')).default([]),
      education: z.array(z.string()).default([]),
      barAdmissions: z.array(z.string()).default([]),
      languages: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { practiceAreas, attorneys };
