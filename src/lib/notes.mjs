/** The file name is a note's date and permanent address: 2026-12-30-1412.md, or 2026-12-30.md.
 * @param {string} id
 */
export function noteDate(id) {
  const day = id.slice(0, 10);
  const date = new Date(`${day}T00:00:00Z`);
  const valid = /^\d{4}-\d{2}-\d{2}(-[a-z0-9-]+)?$/.test(id) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day);
  if (!valid) throw new Error(`Note file names start with a date, such as 2026-12-30-1412.md. Rename: ${id}.md`);
  return date;
}

/** @param {string} markdown */
function plainText(markdown) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^>\s?/gm, '')
    .replace(/[*`~]|\b_|_\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first sentence, or as many whole words as fit.
 * @param {string} text
 */
function shorten(text, limit = 140) {
  const sentence = text.match(/^.{20,}?[.!?…](?=\s|$)/)?.[0] ?? text;
  if (sentence.length <= limit) return sentence;
  return `${sentence.slice(0, limit).replace(/\s+\S*$/, '')}…`;
}

/** A first line "# Title" makes a longer piece; anything else is a short note.
 * @param {string} id
 * @param {string} [body]
 */
export function parseNote(id, body = '') {
  const text = body.trim();
  const heading = text.match(/^# +(.+)/);
  const paragraphs = (heading ? text.slice(heading[0].length) : text).split(/\r?\n\s*\n/).map((block) => block.trim());
  const opening = paragraphs.find((block) => block && !/^(#|!\[|```|\$\$|\||<)/.test(block)) ?? '';
  return { id, date: noteDate(id), title: heading ? plainText(heading[1]) : undefined, excerpt: shorten(plainText(opening)) };
}
