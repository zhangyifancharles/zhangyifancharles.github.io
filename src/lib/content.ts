import { getCollection } from 'astro:content';
import { parseNote } from './notes.mjs';
import { isVisible } from './publishing.mjs';

export const isPreview = import.meta.env.DEV;

/** Newest first. File names sort by date and time. */
export async function getNotes(options: { publishedOnly?: boolean } = {}) {
  const preview = isPreview && !options.publishedOnly;
  const entries = await getCollection('notes', ({ data }) => isVisible(data, { preview }));
  return entries.map((entry) => ({ entry, ...parseNote(entry.id, entry.body) })).sort((a, b) => (a.id < b.id ? 1 : -1));
}
/** Most recently started first. */
export async function getProjects() {
  const entries = await getCollection('projects', ({ data }) => isVisible(data, { preview: isPreview }));
  return entries
    .map((entry) => ({ entry, hasPage: Boolean(entry.body?.trim()) }))
    .sort((a, b) => b.entry.data.started.localeCompare(a.entry.data.started) || a.entry.id.localeCompare(b.entry.id));
}

const format = (date: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(date);
export const formatDate = (date: Date) => format(date, { year: 'numeric', month: 'long', day: 'numeric' });
export const shortDate = (date: Date) => format(date, { month: 'short', day: 'numeric' });
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export function formatPeriod(started: string, ended?: string) {
  const month = (value: string) => format(new Date(`${value}-01T00:00:00Z`), { year: 'numeric', month: 'short' });
  return started === ended ? month(started) : `${month(started)} – ${ended ? month(ended) : 'present'}`;
}
