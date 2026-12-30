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
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, '')
    .replace(/(?<!\\)[*`~]|\b_|_\b/g, '')
    .replace(/\\([^\w\s])/g, '$1')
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

/** A few words that stand for the note in a link: its title, or the first line as typed.
 * @param {string} opening
 */
const firstLine = (opening) => shorten(plainText(opening.split(/(?: {2,}|\\)\r?\n/)[0]), 70).replace(/[\s:;,.–—-]+$/, '');

/** A first line "# Title" makes a longer piece; anything else is a short note.
 * @param {string} id
 * @param {string} [body]
 */
export function parseNote(id, body = '') {
  const text = body.trim();
  const heading = text.match(/^# +(.+)/);
  const paragraphs = (heading ? text.slice(heading[0].length) : text).split(/\r?\n\s*\n/).map((block) => block.trim());
  const opening = paragraphs.find((block) => block && !/^(#|!\[|```|\$\$|\||<)/.test(block)) ?? '';
  const title = heading ? plainText(heading[1]) : undefined;
  return { id, date: noteDate(id), title, label: title || firstLine(opening), excerpt: shorten(plainText(opening)) };
}

const two = (/** @type {number} */ value) => String(value).padStart(2, '0');
/** The writer's local day, as YYYY-MM-DD.
 * @param {Date} now
 */
export const localDay = (now) => `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
/** A new note's file name: the chosen day, then the time of writing.
 * @param {Date} now
 */
export const noteId = (now, day = localDay(now)) => `${day}-${two(now.getHours())}${two(now.getMinutes())}`;

/** Turn what was typed on the writing page into a note file that reads the same way on the site.
 * @param {{ text: string, title?: string, source?: string }} note
 */
export function composeNote({ text, title = '', source = '' }) {
  const oneLine = (/** @type {string} */ value) => value.replace(/\s+/g, ' ').trim();
  const from = oneLine(source).replace(/^(?:[—–-]+ ?)?(?:from )?/i, '');
  const body = text
    .replace(/\r\n?/g, '\n')
    .trim()
    .replace(/^(?=---|\+\+\+)/, '\\') // not a metadata block
    .replace(/(?<=\S)[ \t]*\n(?=[ \t]*\S)/g, '  \n'); // keep single line breaks
  const parts = [oneLine(title) && `# ${oneLine(title)}`, body, from && `— from ${from}`].filter(Boolean);
  // Prices such as "$5 to $10" are not formulas; code and real formulas stay as typed.
  return `${parts.join('\n\n').replace(/(```[\s\S]*?```|`[^`]*`|\\.|\$\$[\s\S]*?\$\$|\$(?=[^\s$])[^$\n]*(?<=[^\s$])\$(?!\d))|\$/g, (_, kept) => kept ?? '\\$')}\n`;
}

/** The reverse of composeNote, for editing. Returns undefined for a hand-written file it could not put back unchanged.
 * @param {string} file
 */
export function splitNote(file) {
  const [, title = '', body, source = ''] = file.match(/^(?:# (.+)\n\n)?([\s\S]*?)(?:\n\n— from (.+))?\n*$/) ?? [];
  const typed = (/** @type {string} */ value) => value.replace(/ {2}\n/g, '\n').replace(/\\\$/g, '$').replace(/^\\(?=---|\+\+\+)/, '');
  const note = { title: typed(title), text: typed(body ?? ''), source: typed(source) };
  return composeNote(note) === file ? note : undefined;
}
