import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const md = (folder: string, shape: z.ZodRawShape) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${folder}` }),
    schema: z.object(shape),
  });

export const collections = {
  articles: md('articles', {
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
  talks: md('talks', {
    title: z.string(),
    kind: z.enum(['COURSE', 'TALK', 'TRAINING', 'BOOK']),
    when: z.coerce.string(),
    summary: z.string(),
    url: z.string().optional(),
  }),
  slides: md('slides', {
    title: z.string(),
    meta: z.string(),
    url: z.string().optional(),
  }),
  projects: md('projects', {
    title: z.string(),
    summary: z.string(),
    status: z.string(),
    url: z.string().optional(),
  }),
};
