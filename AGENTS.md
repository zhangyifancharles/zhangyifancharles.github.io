# Working on this website

Answer the owner in plain Chinese, without assuming programming knowledge. Everything on the website itself is in English.

## Commands

Node.js 24. Run `npm ci` once.

| Command | Purpose |
|---|---|
| `npm run dev` | Local preview at http://127.0.0.1:4321/, including drafts |
| `npm run check` | Types, tests, production build, and a check of every finished page |
| `npm run release -- "What changed"` | Run every check, publish `main`, and wait until the website is updated |

The owner also publishes notes from the website, so GitHub is often ahead of this folder. `release` brings those in first.

## Where things are

| Path | Contents |
|---|---|
| `src/site.ts` | Address, name, description, menu, contact links |
| `src/content/about.md` | The homepage text |
| `src/content/notes/` | One file per note, named by date and time: `2026-12-30-1412.md` |
| `src/content/projects/`, `src/content/pages/` | One file per project or extra page; copy `_template.md` |
| `public/projects/` | PDFs a project links to, in a folder named like the project |
| `src/content.config.ts` | Which fields those files may have |
| `src/lib/notes.ts` | The note format, shared by the site and the writing page |
| `src/pages/new.astro`, `src/scripts/write.ts` | The writing page, which saves notes through GitHub's API |
| `src/styles/` | `global.css` for the site, `prose.css` for written text |
| `scripts/check-output.mjs` | The check of the finished pages |

A note needs no metadata: the file name gives the date and address, a first line `# Title` makes it a longer piece, and a last line `— from …` names a source. If the format changes, `composeNote` and `splitNote` must still undo each other, or published notes can no longer be edited.

An empty projects or pages folder makes Astro print "does not exist or is empty". That is expected.

## Rules

- **Publishing:** publish a change the owner asked for once every check passes, then report it; do not ask each time. Ask first about ideas still being discussed, new personal information, and deleting notes.
- **Text:** use the owner's own words with light corrections. Never invent biography, projects, results, or contacts.
- **Design:** white background, black text, one gray for small details, one serif family, a 650px column. The portrait is the only picture and the only color. No cards, slogans, or decoration.
- **Addresses:** never break a published address. Add moved pages to `redirects` in `astro.config.mjs`.
- **Security:** never ask for, read, or commit the owner's GitHub key. Keep the script policy in `astro.config.mjs`; it protects that key. Do not add third-party scripts.
- **Dependencies:** prefer none. Keep `katex` in `overrides` so formulas and their stylesheet stay the same version.
- **Privacy:** the repository is public, and so is its history. Personal photographs and private drafts stay out.
- Record a decision in `docs/DECISIONS.md` when it would not be obvious from the code.
