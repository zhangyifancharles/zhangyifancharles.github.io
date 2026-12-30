import rss from '@astrojs/rss';
import { formatDate, getNotes } from '../lib/content';
import { site } from '../site';
export async function GET() {
  const notes = await getNotes();
  return rss({
    title: site.name,
    description: site.description,
    site: site.url,
    items: notes.map(({ id, date, title, excerpt }) => ({ title: title ?? formatDate(date), pubDate: date, description: excerpt, link: `/notes/${id}/` })),
    customData: '<language>en</language>',
  });
}
