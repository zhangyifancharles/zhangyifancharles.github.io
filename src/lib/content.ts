import { getCollection, type CollectionEntry } from 'astro:content';
import { parseNote } from './notes';

const isVisible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** Newest first. File names sort by date and time. */
export async function getNotes() {
  const entries = await getCollection('notes', isVisible);
  return entries.map((entry) => ({ entry, ...parseNote(entry.id, entry.body) })).sort((a, b) => (a.id < b.id ? 1 : -1));
}
export type Note = Awaited<ReturnType<typeof getNotes>>[number];

/** Most recently started first. */
export async function getProjects() {
  const entries = await getCollection('projects', isVisible);
  return entries.sort((a, b) => b.data.started.localeCompare(a.data.started) || a.id.localeCompare(b.id));
}
export type Project = CollectionEntry<'projects'>;
export const hasPage = (project: Project) => Boolean(project.body?.trim());

export const getPages = () => getCollection('pages', isVisible);

const format = (date: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(date);
export const formatDate = (date: Date) => format(date, { year: 'numeric', month: 'long', day: 'numeric' });
export const shortDate = (date: Date) => format(date, { month: 'short', day: 'numeric' });
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export function formatPeriod(started: string, ended?: string) {
  const month = (value: string) => format(new Date(`${value}-01T00:00:00Z`), { year: 'numeric', month: 'short' });
  return started === ended ? month(started) : `${month(started)} – ${ended ? month(ended) : 'present'}`;
}
