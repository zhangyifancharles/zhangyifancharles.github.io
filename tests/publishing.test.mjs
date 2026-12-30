import test from 'node:test';
import assert from 'node:assert/strict';
import { isVisible } from '../src/lib/publishing.mjs';
import { composeNote, noteDate, noteId, parseNote } from '../src/lib/notes.mjs';

test('production excludes both drafts and samples', () => {
  assert.equal(isVisible({}), true);
  assert.equal(isVisible({ draft: true }), false);
  assert.equal(isVisible({ demo: true }), false);
});
test('local preview includes samples but never drafts', () => {
  assert.equal(isVisible({ demo: true }, { preview: true }), true);
  assert.equal(isVisible({ draft: true, demo: true }, { preview: true }), false);
});
test('a note takes its date from the file name', () => {
  assert.equal(noteDate('2026-12-30-1412').toISOString(), '2026-12-30T00:00:00.000Z');
  assert.equal(noteDate('2026-12-30').toISOString(), '2026-12-30T00:00:00.000Z');
});
test('a file name without a real date is rejected with the name to fix', () => {
  for (const id of ['thought', '2026-13-01', '2026-02-30', '2026-12-30x']) assert.throws(() => noteDate(id), new RegExp(`Rename: ${id}\\.md`));
});
test('a note without a first heading stays untitled', () => {
  const note = parseNote('2026-12-30', 'One thought.\n\n— from Bowling Alone: a seminar');
  assert.equal(note.title, undefined);
  assert.equal(note.excerpt, 'One thought.');
});
test('a first heading becomes the title and is left out of the excerpt', () => {
  const note = parseNote('2026-12-30', '\n# A *longer* piece\r\n\r\nThe [opening](https://example.org/) sentence is here. Then more.\r\n');
  assert.equal(note.title, 'A longer piece');
  assert.equal(note.excerpt, 'The opening sentence is here.');
});
test('a later heading does not become the title', () => {
  assert.equal(parseNote('2026-12-30', 'Text first.\n\n# Not a title').title, undefined);
});
test('long openings are cut at a whole word', () => {
  const { excerpt } = parseNote('2026-12-30', 'word '.repeat(80));
  assert.ok(excerpt.length <= 141);
  assert.match(excerpt, /word…$/);
});
test('an empty or image-only note has an empty excerpt', () => {
  assert.equal(parseNote('2026-12-30', '').excerpt, '');
  assert.equal(parseNote('2026-12-30', '![A chart](./chart.png)').excerpt, '');
});
test('the writing page names a note after local time', () => {
  const id = noteId(new Date(2026, 0, 2, 3, 4));
  assert.equal(id, '2026-01-02-0304');
  assert.equal(noteDate(id).toISOString(), '2026-01-02T00:00:00.000Z');
});
test('the writing page keeps line breaks and adds the optional parts', () => {
  assert.equal(composeNote({ text: ' One.\r\nTwo.\n\nThree. ' }), 'One.  \nTwo.\n\nThree.\n');
  assert.equal(composeNote({ text: 'Body.', title: ' A  title ', source: 'from Bowling Alone: a seminar' }), '# A title\n\nBody.\n\n— from Bowling Alone: a seminar\n');
});
test('typed text is not mistaken for metadata or formulas', () => {
  assert.equal(composeNote({ text: '---\na: b' }), '\\---  \na: b\n');
  assert.equal(composeNote({ text: 'From $5 to $10, $5-$10.' }), 'From \\$5 to \\$10, \\$5-\\$10.\n');
  assert.equal(composeNote({ text: 'Keep $x^2$, \\$5, and `$ code`.' }), 'Keep $x^2$, \\$5, and `$ code`.\n');
  assert.equal(parseNote('2026-01-02', composeNote({ text: 'Text.', title: 'Why $20 matters' })).title, 'Why $20 matters');
});
