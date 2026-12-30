# Personal website

An English personal website for desktop, built with Astro, Markdown, and native CSS.

Live website: https://zhangyifancharles.github.io/

Source repository: https://github.com/zhangyifancharles/zhangyifancharles.github.io

The design uses a pure white background, black text, serif typography, and a centered 650px reading column. Gray is used only for dates, sources, and other small details. The header places the name on the left, and About / Notes / Projects in the center. The footer of every page holds the contact links. The notes also have an RSS feed, `/rss.xml`, which feed readers find from the page's address; no visible link points to it. The homepage is a personal introduction with a link to the latest notes. Apart from the portrait there are no illustrations, cards, promotional headings, or colored accents.

## Local development

Use Node.js 24 and run these commands from this folder:

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4321/`. If running from an agent environment that backgrounds Astro automatically, use `npm run dev -- --ignore-lock` for a foreground server.

## Write a note

Open https://zhangyifancharles.github.io/new/, type, and press **Publish** (or ⌘ Enter). The page reports when the website has been updated, usually within a minute. Only the text is required; the date starts as today and can be set to an earlier day. Unfinished text is kept in the browser until it is published.

The first time, the page explains how to create a GitHub key and connect the browser. Give the key access to this repository only. It is stored in that browser, sent only to GitHub, and never added to the repository; anyone using that browser profile can publish. Keys last up to a year; when one expires, the page asks for a new one. A connected browser also shows a “New note” link on the Notes page and an “Edit” link on each note, where it can be changed, moved to another date, or deleted. Moving a note to another date also changes its address. The writing page itself is public but does nothing without a key, and is not listed for search engines.

### Note files

Notes hold everything from a two-sentence thought to a full article. A note is a plain text file in `src/content/notes/`, named after its date and time. The writing page creates it; it can also be written by hand:

```text
2026-12-30-1412.md
```

```markdown
Two or three sentences, whatever I noticed.

— from a seminar on social capital
```

- No metadata is needed. The date, the order, and the permanent address `/notes/2026-12-30-1412/` all come from the file name. `2026-12-30.md` also works.
- A note without a title appears in full in the list.
- To turn it into a longer piece, make the first line `# A title`. The list then shows the title and the first sentence, and the address stays the same.
- Name the source on the last line if there is one. It is ordinary text, so colons and quotation marks are safe. A last line that begins with `— ` is set smaller and in italics.
- Markdown, footnotes, code, and `$math$` work. Put an image beside the note and write `![What it shows](./chart.png)`. An italic line right below an image becomes its caption.

This repository is public, and deleted text stays in its history. Keep private thoughts and drafts elsewhere.

## Add a project

Create a file in `src/content/projects/`. The file name becomes its address.

```yaml
---
title: "A project title"
summary: "One or two sentences."
started: 2026-09
ended: 2026-12          # leave out while it is in progress
role: "What I did"      # optional
with: ["A collaborator"] # optional
links:                  # optional
  - label: Code
    url: https://example.org/
---
```

Text below the metadata gives the project its own page. Without it, the project stays a single row on the Projects page. Link to related notes from that text.

## Edit the introduction

The introduction is `src/content/about.md`, in Markdown, so it can hold links. Its first line is the greeting. The same text is used on `/` and `/about/`; `/about/` names `/` as its canonical address and is left out of the sitemap.

`src/data/profile.json` holds the name, the site description, the portrait and its credit line (`portraitCredit`), the repository, the anonymous GitHub address used to sign published notes (`commitEmail`), and the contact links shown in the footer (`email`, `github`, `otherLinks`). Empty contact fields are omitted.

The portrait is a drawing of the owner and Snoopy, shown at the right of the introduction. In windows up to 960px wide it takes the right side of the text column, and up to 640px wide it sits above the text. It blinks now and then, and when the pointer is over it; the closed eyes are drawn in `src/components/ProfileContent.astro` in the coordinates of the original 2000px drawing, so a new picture needs new coordinates or no blink. The tab icon `public/favicon.png` is the face from the same drawing. Keep the original drawing outside the repository. Typography uses local Georgia / Times fonts without external font requests. The link preview image is `public/images/social-card.png`, exported from the SVG beside it.

## Samples and drafts

Files with `demo: true` in their metadata appear in local development and are excluded from the public website. Files with `draft: true` are excluded in both.

## GitHub Pages

A deployment workflow is included in `.github/workflows/deploy.yml`. It supports both `USERNAME.github.io` repositories and project repositories with a URL subpath. Configure the repository's Pages source as **GitHub Actions**. A custom domain can be specified with the `SITE_URL` repository variable and the corresponding GitHub Pages domain settings.

The owner has approved publication and `readyToPublish` is `true`. The profile guard requires a real name, a site description, and an introduction that begins with a greeting; contact information is optional. The release guard prevents publishing an unapproved or placeholder profile. The site uses `zhangyifancharles/zhangyifancharles.github.io`, following the owner's account and repository rename on 2026-10-23, with GitHub Actions as the Pages source. Future pushes to `main` automatically rebuild and publish the site.

The deployment build command is `node scripts/astro.mjs build`. The deployment workflow runs only the static build and the profile publication guard; it does not run the test suite, Astro check, or output checker, as requested. The static build and GitHub Pages deployment completed successfully on 2026-10-23. No tests or browser validation were run. The optional `npm run build` command also performs Astro and output checks; those checks are not part of the deployment workflow.

## Current scope

- English interface, metadata, sample notes, and sample projects.
- Desktop layout that adapts to narrow windows; no dedicated mobile navigation or mobile stylesheet.
- Static pages; no account system, database, comments, or analytics.
- Published as ZHANG Yifan Charles at https://zhangyifancharles.github.io/.
- Owner-supplied biography, research interests, contact links, and notes are published; real projects remain empty until supplied.

See `docs/DECISIONS.md` for the latest scope decisions.
