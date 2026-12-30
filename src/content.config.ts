import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const visibility = {
  draft: z.boolean().default(false),
  demo: z.boolean().default(false),
};
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Write months as YYYY-MM, for example 2026-09.');

/** A note is plain text. Its date comes from the file name and its title, if any, from a first line "# Title". */
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object(visibility),
});
/** A project gets its own page only when there is text below the metadata. */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    ...visibility,
    title: z.string().min(1),
    summary: z.string().min(1),
    started: month,
    ended: month.optional(),
    role: z.string().min(1).optional(),
    with: z.array(z.string().min(1)).default([]),
    links: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
  }),
});
export const collections = { notes, projects };
