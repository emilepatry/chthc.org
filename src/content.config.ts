import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per update. See "Add a news item" in the README.
const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.string().optional(),
      photo: image().optional(),
      photoDescription: z.string().optional(),
      /** Address of an article. Items with a link show under "In the news". */
      link: z.url().optional(),
    }),
});

// Testimonials that open on the page. See "Add a testimonial" in the README.
const letters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/letters' }),
  schema: z.object({
    title: z.string(),
    name: z.string(),
    /** Set when the writer isn't named, so the letter isn't signed with the heading. */
    unsigned: z.boolean().default(false),
    role: z.string().optional(),
    summary: z.string().optional(),
    /** The scan or PDF in public/files, for browsers without JavaScript. */
    original: z.string().optional(),
  }),
});

export const collections = { news, letters };
