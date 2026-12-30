# Decisions

What was chosen and why. Earlier versions and the full log are in this file's Git history.

## Content

- **An introduction, not a list of achievements.** The owner is an undergraduate and wants the site to show ongoing thinking. The homepage uses the owner's own wording and holds no research statement. The greeting shows the owner's Chinese name, the only Chinese on the site.
- **Notes instead of a blog.** Short reactions and longer pieces share one format and one page. Nothing but the text is required, so that writing one takes no preparation.
- **No metadata in notes.** The file name gives the date and the permanent address, so adding a title later never changes a link. In a trial, a colon in a metadata field stopped the whole site from building.
- **A plain link to the notes from the homepage.** Showing the latest note there made the page too long.
- **Unpublished work shows only a name and “In progress”.** No description, dates, collaborators, or links until the owner says it can be public. This file and the commit messages are public too.
- **The Kasumigaseki zine is one project that holds its chapters as PDFs.** The chapters belong together, and the owner preferred the originals to a summary page. The published files are copies without personal numbers; treat later chapters the same way.
- **Email and Instagram in the footer of every page.** In the header, contact links crowded the menu. The address is written out so that people who use webmail can copy it. These are the only two links, as the owner prefers; a separate contact page would hold too little.
- **The RSS feed has no visible link.** Few visitors would recognize it, and feed readers find it by themselves.
- **A drawing instead of a photograph.** The owner chose to keep Snoopy after learning that the character is protected by copyright. The credit is a courtesy, not permission. If the rights holder objects, replace the drawing.

## Design

- **White, black, one gray, one serif family.** Colored, illustrated, and card-based versions were rejected as too decorated.
- **Local fonts.** Georgia and Times need no download and no request to another company.
- **Only links within text are underlined.** With a line under every link, none stood out. Links that stand alone are clear from their place or an arrow, and show the line on hover. On the Projects page the arrow marks which projects can be opened.
- **Fireworks at New Year** are the one seasonal decoration. `src/components/NewYear.astro` shows them from 1 to 3 January by the visitor's clock, every year, in the colors of the drawing. Open `/?new-year` in the local preview to see them on any day.
- **Liveliness from small movements.** A blink, a sliding menu line, and the browser's own page transitions. All are off for visitors who prefer reduced motion.
- **One layout that adapts.** Narrow windows and phones are supported without a separate mobile design.

## Structure (2026-12-30)

The owner asked for a solid foundation that is easy to maintain.

- **One settings file, `src/site.ts`,** in place of a JSON file, environment variables, and links written into components.
- **Extra pages from Markdown.** A CV or a publication list needs one file and one menu line.
- **Templates beside the content** in place of sample entries. The local preview now matches the website, apart from drafts, which are marked.
- **Root addresses only.** Support for publishing under a subfolder was removed, since neither GitHub nor a custom domain needs it here.
- **`/about/` forwards to the homepage** instead of repeating it.
- **Every change is checked before it is published,** including notes written on the website. This replaces the earlier choice to publish without checks, and adds only a few seconds. Faults in the site stop publication; slips inside a note are only reported, so that one note cannot block the next.
- **A strict script policy.** The writing page keeps a GitHub key in the browser. Pages may run only the site's own scripts and may send data only to GitHub, so text pasted into a note cannot steal the key.
- **Updates proposed four times a year** as one pull request, tested automatically and merged by hand.
- **Not added:** search, tags, comments, analytics, a content management system, dark mode. Search may be worth adding once there are a few hundred notes.
