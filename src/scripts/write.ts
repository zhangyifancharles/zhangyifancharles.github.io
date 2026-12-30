/** The owner's writing page: publish, change, or delete a note through GitHub's API. */
import { composeNote, localDay, noteId, splitNote } from '../lib/notes';
import { site } from '../site';

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const keyForm = find<HTMLFormElement>('key-form');
const form = find<HTMLFormElement>('note-form');
const key = find<HTMLInputElement>('key');
const date = find<HTMLInputElement>('date');
const title = find<HTMLInputElement>('title');
const text = find<HTMLTextAreaElement>('text');
const source = find<HTMLInputElement>('source');
const publish = find<HTMLButtonElement>('publish');
const remove = find<HTMLButtonElement>('remove');
const status = find('status');

const editing = new URLSearchParams(location.search).get('edit');
let original: { sha: string; asTyped: boolean } | undefined;
let dateChosen = Boolean(editing);
let busy = false;
let latest = '';

const say = (...parts: (string | Node)[]) => status.replaceChildren(...parts);
const link = (label: string, url: string) => Object.assign(document.createElement('a'), { textContent: label, href: url });
const file = (id: string) => `contents/src/content/notes/${id}.md`;
const encode = (value: string) => btoa(Array.from(new TextEncoder().encode(value), (byte) => String.fromCharCode(byte)).join(''));
const decode = (value: string) => new TextDecoder().decode(Uint8Array.from(atob(value.replace(/\s/g, '')), (char) => char.charCodeAt(0)));
const github = (path: string, init: RequestInit = {}) => fetch(`https://api.github.com/repos/${site.repository}/${path}`, {
  ...init,
  cache: 'no-store',
  headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${localStorage.getItem('note-key')}`, 'X-GitHub-Api-Version': '2022-11-28' },
});
const commit = (method: 'PUT' | 'DELETE', id: string, message: string, details: object) => github(file(id), {
  method, body: JSON.stringify({ message, branch: 'main', committer: { name: site.name, email: site.commitEmail }, ...details }),
});

function show() {
  const connected = Boolean(localStorage.getItem('note-key'));
  keyForm.hidden = connected;
  form.hidden = !connected || Boolean(editing && !original);
  if (!connected) key.focus();
  else if (!form.hidden) text.focus();
}
function today() {
  date.max = localDay(new Date());
  if (!dateChosen) date.value = date.max;
}

/** Run one request at a time and explain any failure. What was typed always stays on the page. */
async function attempt(label: string, work: () => Promise<Response>) {
  if (busy) return;
  busy = publish.disabled = remove.disabled = true;
  say(label);
  try {
    const response = await work();
    if (response.ok) return response;
    if ([401, 403, 404].includes(response.status)) {
      localStorage.removeItem('note-key');
      show();
      say('GitHub did not accept the key. It may have expired, or it may not include this repository. Your text is safe; connect again with a new key.');
    } else if (response.status === 422) say('There is already a note from this minute. Wait a minute, then publish again.');
    else if (response.status === 409) say('This note was changed somewhere else in the meantime. Copy your text, then reload this page.');
    else say(`GitHub answered with error ${response.status}. Your text is safe; try again.`);
  } catch {
    say('GitHub could not be reached. Your text is safe; try again.');
  } finally {
    busy = publish.disabled = remove.disabled = false;
  }
}

/** Watch the site being rebuilt, then refresh this browser's saved copies of the pages. */
async function follow(response: Response, done: string, id?: string) {
  const { sha } = (await response.json()).commit;
  latest = sha;
  say(`${done} The website will be up to date in about a minute…`);
  for (let tries = 0; tries < 30; tries++) {
    await new Promise((resolve) => setTimeout(resolve, 6000));
    if (latest !== sha) return;
    const run = await github(`actions/runs?head_sha=${sha}&per_page=1`).then((answer) => answer.json()).then((data) => data.workflow_runs?.[0]).catch(() => undefined);
    if (run?.status !== 'completed' || run.conclusion === 'cancelled') continue; // a newer update took over
    if (run.conclusion !== 'success') return say(`${done} The website could not be updated, so the previous version is still online. `, link('See what happened', run.html_url), '.');
    const page = id && `/notes/${id}/`;
    await Promise.allSettled(['/', '/notes/', ...(page ? [page] : [])].map((url) => fetch(url, { cache: 'reload' })));
    return say(`${done} The website is up to date. `, page ? link('Read it', page) : link('See all notes', '/notes/'), '.');
  }
  say(`${done} The website is taking longer than usual; look at `, link('Notes', '/notes/'), ' in a few minutes.');
}

keyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  localStorage.setItem('note-key', key.value.trim());
  keyForm.reset();
  say();
  show();
  if (editing && !original) load(editing);
});
find('disconnect').addEventListener('click', () => {
  localStorage.removeItem('note-key');
  show();
  say('Disconnected. To cancel the key itself, delete it in your GitHub settings.');
});

date.addEventListener('input', () => { dateChosen = true; });
addEventListener('focus', today);
form.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) form.requestSubmit();
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!text.value.trim()) return;
  today();
  const content = encode(original?.asTyped ? text.value : composeNote({ title: title.value, text: text.value, source: source.value }));
  if (!editing || !original) {
    const id = noteId(new Date(), date.value);
    const response = await attempt('Publishing…', () => commit('PUT', id, `Add note ${id}`, { content }));
    if (!response) return;
    form.reset();
    localStorage.removeItem('note-draft');
    dateChosen = false;
    today();
    return follow(response, 'Published.', id);
  }
  const { sha } = original;
  const id = date.value + editing.slice(10);
  let response = await attempt('Saving…', () => commit('PUT', id, `Edit note ${id}`, id === editing ? { content, sha } : { content }));
  if (!response) return;
  form.hidden = true;
  if (id !== editing) {
    response = await attempt('Moving to the new date…', () => commit('DELETE', editing, `Move note ${editing} to ${id}`, { sha }));
    if (!response) return say('Saved under the new date, but the copy under the old date could not be removed. ', link('Open the old copy', `?edit=${editing}`), ' and delete it.');
  }
  follow(response, 'Saved.', id);
});
remove.addEventListener('click', async () => {
  if (!editing || !original || !confirm('Delete this note from the website? Its text stays in the public history on GitHub.')) return;
  const { sha } = original;
  const response = await attempt('Deleting…', () => commit('DELETE', editing, `Delete note ${editing}`, { sha }));
  if (!response) return;
  form.hidden = true;
  follow(response, 'Deleted.');
});

async function load(id: string) {
  say('Opening…');
  const response = await github(`${file(id)}?ref=main`).catch(() => undefined);
  if (response?.status === 404) return say('This note is not on GitHub. It may have been deleted or moved to another date.');
  if (response?.status === 401) return attempt('', async () => response);
  if (!response?.ok) return say('The note could not be opened. Reload this page to try again.');
  const data = await response.json();
  const content = decode(data.content);
  const parts = splitNote(content);
  original = { sha: data.sha, asTyped: !parts };
  text.value = parts?.text ?? content;
  title.value = parts?.title ?? '';
  source.value = parts?.source ?? '';
  title.hidden = find('source-line').hidden = !parts;
  date.value = id.slice(0, 10);
  say();
  show();
}

today();
if (editing) {
  find('heading').textContent = 'Edit note';
  publish.textContent = 'Save';
  remove.hidden = false;
  if (localStorage.getItem('note-key')) load(editing);
} else {
  // Unfinished text survives a closed tab.
  const draft = JSON.parse(localStorage.getItem('note-draft') ?? '{}');
  text.value = draft.text ?? '';
  title.value = draft.title ?? '';
  source.value = draft.source ?? '';
  if (draft.date) { date.value = draft.date; dateChosen = true; }
  form.addEventListener('input', () => localStorage.setItem('note-draft', JSON.stringify({ text: text.value, title: title.value, source: source.value, date: dateChosen ? date.value : undefined })));
}
show();
