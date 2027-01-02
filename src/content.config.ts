import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

import { FILAMENT_KEYS } from './lib/filaments';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string().optional(),
      summary: z.string(),
      category: z.string(),
      series: z.string().optional(),
      version: z.string().default('v1'),
      order: z.number().default(100),
      date: z.coerce.date(),
      specs: z.object({
        dimensions: z.string(),
        weight: z.string(),
        colors: z.string(),
        swaps: z.string(),
        material: z.string().default('PETG'),
        hardware: z.string().default('None'),
        supports: z.string().default('None'),
        cad: z.string().default('Build123d / OpenCASCADE'),
      }),
      filaments: z.array(z.enum(FILAMENT_KEYS)),
      sourceUrl: z.url().optional(),
      sourceLabel: z.string().optional(),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      video: z
        .object({
          url: z.url(),
          caption: z.string().optional(),
        })
        .optional(),
    }),
});

const projectNotes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/project-notes',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({}),
});

export const collections = { projects, projectNotes };
