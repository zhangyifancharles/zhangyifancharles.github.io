import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Files whose names begin with "_" are templates and never appear on the site. */
const files = (folder: string) => glob({ pattern: '[^_]*.md', base: `./src/content/${folder}` });
/** Drafts appear only in the local preview. The repository is public, so they are not private. */
const draft = z.boolean().default(false);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Write months as YYYY-MM, for example 2026-09.');

export const collections = {
  /** A note is plain text. Its date comes from the file name and its title, if any, from a first line "# Title". */
  notes: defineCollection({ loader: files('notes'), schema: z.strictObject({ draft }) }),
  /** Only the title is required. A project gets its own page only when there is text below the metadata. */
  projects: defineCollection({
    loader: files('projects'),
    schema: z.strictObject({
      title: z.string().min(1),
      summary: z.string().min(1).optional(),
      started: month.optional(),
      ended: month.optional(),
      role: z.string().min(1).optional(),
      with: z.array(z.string().min(1)).default([]),
      links: z.array(z.strictObject({ label: z.string().min(1), url: z.url() })).default([]),
      draft,
    }),
  }),
  /** Any other page, such as a CV: cv.md appears at /cv/. Add it to the menu in src/site.ts. */
  pages: defineCollection({
    loader: files('pages'),
    schema: z.strictObject({ title: z.string().min(1), description: z.string().min(1), draft }),
  }),
};
