/**
 * Checks the finished website in dist/ before it is published.
 * A fault in the site itself stops publication. A slip inside a page's own text, such as a dead link
 * in a note, is only reported, so that one note can never keep later ones from being published.
 */
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { parseHTML } from 'linkedom';
import { parse as parseYAML } from 'yaml';
import { site } from '../src/site.ts';

const root = path.resolve('dist');
const faults = [];
const slips = [];
const report = (element, message) => (element?.closest?.('.prose') ? slips : faults).push(message);
const exists = (file) => stat(file).then(() => true, () => false);

const files = (await readdir(root, { recursive: true, withFileTypes: true })).filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
const pages = new Map();
for (const file of files.filter((name) => name.endsWith('.html'))) {
  const { document } = parseHTML(await readFile(file, 'utf8'));
  pages.set(file, { document, address: `/${path.relative(root, file).split(path.sep).join('/').replace(/index\.html$/, '')}`, redirect: Boolean(document.querySelector('meta[http-equiv="refresh"]')) });
}

let links = 0;
for (const [, { document, address, redirect }] of pages) {
  if (!redirect) {
    const headings = [...document.querySelectorAll('h1')];
    if (headings.length === 0) faults.push(`${address} has no main heading`);
    if (headings.length > 1) report(headings.at(-1), `${address} has ${headings.length} main headings; use "## " for sections`);
    for (const image of document.querySelectorAll('img:not([alt]), img[alt=""]')) report(image, `${address} has an image without a description: ${image.getAttribute('src')}`);

    // Only the site's own scripts may run: each one written into a page must be named in that page's policy.
    const policy = document.querySelector('meta[http-equiv="content-security-policy" i]')?.getAttribute('content') ?? '';
    const scripts = policy.match(/script-src ([^;]*)/)?.[1] ?? '';
    if (!scripts || scripts.includes('unsafe-inline')) faults.push(`${address} does not limit which scripts may run`);
    for (const script of document.querySelectorAll('script:not([src])')) {
      const hash = createHash('sha256').update(script.textContent).digest('base64');
      if (!scripts.includes(hash)) report(script, `${address} contains a script that browsers will block`);
    }
  }
  for (const element of document.querySelectorAll('a[href], img[src], script[src], link[rel="stylesheet"], link[rel="icon"], meta[property="og:image"]')) {
    const value = element.getAttribute('href') ?? element.getAttribute('src') ?? element.getAttribute('content');
    const url = URL.canParse(value, site.url + address) ? new URL(value, site.url + address) : undefined;
    if (!url) { report(element, `${address} has an unreadable link: ${value}`); continue; }
    if (url.origin !== site.url) continue;
    links++;
    const target = path.join(root, decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
    if (!(await exists(target))) report(element, `${address} links to something that does not exist: ${value}`);
    else if (url.hash && pages.has(target) && !pages.get(target).document.getElementById(decodeURIComponent(url.hash.slice(1)))) report(element, `${address} links to a missing section: ${value}`);
  }
}

// Everything meant to be public has its page, and drafts and templates appear nowhere.
const [feed, ...sitemap] = await Promise.all(['rss.xml', 'sitemap-0.xml'].map((name) => readFile(path.join(root, name), 'utf8')));
for (const collection of ['notes', 'projects', 'pages']) {
  for (const file of (await readdir(path.resolve('src/content', collection))).filter((name) => name.endsWith('.md'))) {
    const id = file.slice(0, -3);
    const [, metadata = '', body] = (await readFile(path.resolve('src/content', collection, file), 'utf8')).match(/^(?:---\s*\n([\s\S]*?)\n---)?([\s\S]*)$/);
    const isPublic = !id.startsWith('_') && !parseYAML(metadata)?.draft;
    const address = collection === 'pages' ? `/${id}/` : `/${collection}/${id}/`;
    const expected = isPublic && (collection !== 'projects' || Boolean(body.trim()));
    if ((await exists(path.join(root, address, 'index.html'))) !== expected) faults.push(expected ? `${address} is missing` : `${address} should not be public`);
    if (!isPublic && [feed, ...sitemap].some((text) => text.includes(address))) faults.push(`${address} is listed but should not be public`);
  }
}

const mark = process.env.GITHUB_ACTIONS ? { slip: '::warning::', fault: '::error::' } : { slip: '! ', fault: '✗ ' };
for (const slip of new Set(slips)) console.log(mark.slip + slip);
for (const fault of new Set(faults)) console.error(mark.fault + fault);
if (faults.length) process.exitCode = 1;
else console.log(`✓ ${pages.size} pages and ${links} internal links checked${slips.length ? `, ${new Set(slips).size} to look at` : ''}.`);
