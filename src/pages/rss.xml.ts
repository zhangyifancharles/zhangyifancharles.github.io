import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { formatDate, getNotes } from '../lib/content';
import profile from '../data/profile.json';
import { href } from '../lib/links';
export async function GET(context: APIContext) {
  const notes = await getNotes({ publishedOnly: true });
  return rss({
    title: profile.siteName,
    description: profile.description,
    site: context.site ?? context.url.origin,
    items: notes.map(({ id, date, title, excerpt }) => ({ title: title ?? formatDate(date), pubDate: date, description: excerpt, link: href(`notes/${id}/`) })),
    customData: '<language>en</language>',
  });
}
