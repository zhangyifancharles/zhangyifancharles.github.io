# Website decisions

## 2026-12-30 — Credit for Snoopy

- Name the rights holder in small gray text at the end of the homepage, the only page that shows the drawing. The credit is a courtesy and does not replace permission. If the rights holder objects, replace the drawing and clear `portraitCredit`.

## 2026-12-30 — Contact links

- Show the email address and GitHub in the footer of every page, as text links. The address is written out so that people who use webmail can copy it. No phone number or messaging account is published.
- Align the footer with the left edge of the text on every page instead of centering it, so the introduction, the notes link, and the contact links share one line.
- Do not put them in the header: with the name and navigation it would hold six or more links, and narrow windows would need a different place for them. The footer is the same on every screen and follows the introduction on the homepage.
- Drop the footer's Home link, which repeats the name and About in the header, and the RSS link, which few visitors would recognize. The feed itself stays, and feed readers still find it from the page's address.

## 2026-12-30 — Introduction wording

- Use the owner's own wording: Peking University first, then the double degree program at SILS, Waseda University.
- Say "My ambition is to" and join it with the paragraph on problems and ideas. End that paragraph with the wish to tackle such problems by working across disciplines, in place of the line about disciplinary boundaries. The list of interests is unchanged. The owner turned down a version built around research questions as too academic for an undergraduate.
- Add the owner's paragraph on what the notes are, with light grammar edits. It follows the paragraph on the two universities, so visitors meet the most personal part early. The link to the notes stays at the end of the introduction, as the owner prefers.

## 2026-12-30 — A calmer homepage

The owner found the latest note at the end of the homepage too long, and chose a plain link over a shorter version.

- Link from the homepage to the Notes page with "Latest notes →". It shows no note text, so the homepage stays an introduction.
- Name a note in the links between notes by its title or its first line as typed.
- Keep the text in one even column beside the portrait. Text flowing around the drawing broke lines at uneven widths, so this replaces the earlier choice for medium windows.

## 2026-12-30 — Illustrated portrait

- Replace the photograph with a drawing the owner made with an image tool and chose: the owner in the racing jacket, standing beside Snoopy. The owner asked to keep Snoopy after being told that the character is protected by copyright.
- Show the whole figure at 200px wide beside the introduction, level with the greeting. It is the only color on the page.
- Let the text flow around the drawing in medium windows instead of placing it above the text.
- Add one small movement: an occasional blink, and two blinks when the pointer is over the drawing. It is off for visitors who prefer reduced motion.
- Use the face from the drawing as the tab icon in place of the black dot, and remove the photograph from the published files.

## 2026-12-30 — Dates, editing, and a clearer, livelier design

The owner asked to set a note's date and for a design that is more beautiful, lively, clear, and natural. Decoration, illustrations, cards, and color were rejected earlier, so the change comes from hierarchy, spacing, and small movements.

- Let the writing page set an earlier date, and change, move, or delete a published note. It is laid out like a published note and reports when the website has been updated.
- Add one gray, for dates, sources, and other small details. Reading text, titles, and links stay black.
- Set longer pieces apart with a larger title, and the source line with small italics.
- In wide windows, hang the year beside its notes, like the portrait beside the introduction, and keep it in view while scrolling.
- Show a short note in larger type on its own page, and link to the earlier and later note.
- Use the browser's own page transitions: a short fade, a menu line that slides to the current page, and titles that travel from the list to their page. This replaces the earlier decision against transitions; it needs no script, and is off for visitors who prefer reduced motion.
- Stop splitting words inside table cells.

## 2026-12-30 — Write notes on the website itself

The owner asked to add notes directly on the site, from a computer rather than a phone.

- Turn `/new/` into a writing page that publishes through GitHub's API. It replaces the shortcut to GitHub's editor. The site stays static, with no server and no third-party script.
- Use a fine-grained GitHub key limited to this repository's contents. The owner creates it and pastes it once; it is kept in that browser's local storage and never enters the repository.
- Require only the text. Source and title are optional fields, so no Markdown knowledge is needed.
- Keep typed line breaks, and do not read prices such as "$5 to $10" as formulas.
- Sign published notes with GitHub's anonymous address so the owner's email address is not exposed.
- Show a “New note” link on the Notes page only in a connected browser.

## 2026-12-30 — Notes replaces Blog

The owner is an undergraduate and wants the site to show ongoing thinking rather than a list of achievements. The owner proposed a library of small reactions to things learned, found that it overlapped with Blog, asked for the two to be merged, and asked for Projects to stay.

- Replace Blog with Notes at `/notes/`. No post had been published under `/writing/`, so no article address breaks.
- Use one format for short and long writing. A first line `# Title` makes a longer piece; everything else appears in full in the list.
- Require no metadata. The file name supplies the date and the permanent address, so adding a title later never changes a link. In a trial, a source written as metadata stopped the whole site from building when a book title contained a colon; a last line of ordinary text avoids that.
- Reject a file name without a date, with a message naming the file, rather than silently leaving the note out.
- Drop the Research & technical / Notes & essays categories, separate summaries, covers, and the table of contents.
- Keep the homepage a personal introduction, as decided on 2026-10-23, and add only one line for the latest note. It replaces the automatic links to the blog and projects, which the header already provides.
- Describe a project by its period, role, collaborators, and links. Only projects with text get their own page.
- Move the introduction from JSON to Markdown so it can contain links. The wording is unchanged; quotation marks are now typographic.
- Add `/new/`, an unlisted shortcut that opens GitHub's editor on a new note.
- Limit the small caption style to an italic line right below an image. It had also shrunk any paragraph containing a single italic phrase.
- Show contact links in the header only.
- Not adopted: another template, site search, comments, tags, dark mode, and page transitions.
- Checked in the local preview. With the owner's approval for this change, the tests, profile check, Astro check, production build, and output checker were run and passed, both on the site as it is and on a temporary copy containing real-style notes and a project.

## 2026-12-30 — Small fixes after a full review

The owner asked for the small issues found in a review to be fixed, and set content additions aside for now.

- Show the portrait above the introduction, and the blog topics above the article list, in windows up to 1065px wide. Both sit outside the 650px column and were cut off there. The wider layout is unchanged.
- Let the reading column shrink and the navigation wrap in narrow windows. This is a safeguard for resized desktop windows, not a mobile design; it adds the first width breakpoints to the stylesheet.
- Stop converting article images to grayscale, so color figures stay readable. Text, links, and code remain black on white.
- Replace the link preview image, which still showed the rejected warm-white and green "Notes & things" design, with a white card carrying the owner's name and stated aim.
- Update the site description to cover the current research interests.
- Label the header link Projects to match its page heading, and show the Blog heading on the Blog page.
- Point `/about/` at `/` as its canonical address and leave it out of the sitemap, since both show the same introduction.
- Omit the empty contact navigation until contact links are supplied.

## 2026-10-24 — Finalized research-interest list

- Publish the owner's final five research interests: machine behavior and LLM-based social simulation; political behavior and political emotions; AI alignment and global governance; risk perception and decision-making; and urban studies.
- Keep the existing unnumbered list presentation so the homepage remains simple and readable.

## 2026-10-24 — Refined research-interest wording

- Use the approved first wording direction for the four research interests.
- Refine the list to: LLM-based social simulation, including political psychology, public space, and social capital; AI alignment and global governance; political emotions; and risk perception and decision-making.
- Do not include collective behavior in the published list.

## 2026-10-24 — Current research interests

- Replace the single research-interest item with four owner-supplied areas: LLM-based social simulation; AI alignment and global governance; emotions in politics; and understanding risk.
- Describe political behavior psychology, public space, and social capital as examples within LLM-based social simulation.
- Lightly edit capitalization, punctuation, and spelling for clear English, including correcting `allignment` to `alignment`.

## 2026-10-24 — Portrait placement beside the reading column

- Move the portrait out of the text flow and place it just outside the right edge of the 650px reading column, aligned with the greeting.
- Reduce the displayed portrait to 144 × 180px so it supports the introduction without narrowing or interrupting the paragraphs.
- Preserve the owner-supplied crop, natural color, plain rectangular treatment, monochrome page, and desktop-only scope.
- No test suite or browser validation is required; the existing GitHub Pages workflow performs the static deployment build.

## 2026-10-23 — GitHub username and Pages address migration

- The owner personally changed the GitHub username to `zhangyifancharles` and confirmed completion.
- Rename the existing website repository to `zhangyifancharles/zhangyifancharles.github.io`, preserving repository ID `1431075826` and its commit history.
- Use `https://zhangyifancharles.github.io/` as the canonical homepage and `https://github.com/zhangyifancharles/zhangyifancharles.github.io.git` as the Git remote.
- The deployment configuration derives the site origin and root base from `GITHUB_REPOSITORY`; no application code change or `SITE_URL` override is needed. Publishing this documentation update triggers a build for the renamed repository.
- Preserve earlier deployment addresses below as historical records. Keep the existing English desktop layout and portrait.
- No tests or browser validation were run, per the owner's instruction. The required static build and Pages deployment run through GitHub Actions; deployment completion is reported separately after Actions finishes.

## 2026-10-23 — Owner-supplied portrait

- The owner supplied a personal photograph and requested a suitable placement on the existing website.
- Display a 176 × 220px rectangular portrait at the right of the introduction, using the shared homepage/About component. Keep the 650px reading column, plain typography, and white background with black text. Retain natural color in the photo without borders, shadows, or decorative framing.
- Store only a cropped, compressed 640 × 800 JPEG in `public/images/zhang-yifan-charles.jpg`; preserve the supplied original outside the repository and strip camera metadata from the published derivative. Configure the asset path through `portrait` in the profile data, and use the existing base-aware URL helper and English alt text.
- Publish through the existing GitHub Actions workflow. No test suite, Astro check, output checker, or browser validation was run, per the owner's continuing instruction; the workflow performs the static build required for deployment.

## 2026-10-23 — GitHub Pages deployment completed

- The owner explicitly requested GitHub deployment and completed GitHub authorization for CharlesZhang-06.
- The personal-site repository did not exist, so create the public repository `CharlesZhang-06/CharlesZhang-06.github.io` without replacing existing remote content.
- Publish at https://charleszhang-06.github.io/ with GitHub Actions as the Pages source. Pushes to `main` rebuild and deploy automatically.
- Initial source commit: `1227c6e28de5c8a660ca0f946ff4cc7fb846ffc2`. Deployment run: https://github.com/CharlesZhang-06/CharlesZhang-06.github.io/actions/runs/39960711561. Both the build and deploy jobs completed successfully, and the Pages API reported `built`.
- The required local static build and remote deployment build succeeded. No test suite, Astro check, output checker, or browser validation was run, per the owner's instruction.
- Preserve the English monochrome desktop design. Development samples are excluded from production; Blog and Project remain empty until real content is supplied.

## 2026-10-23 — GitHub Pages publication preparation

The owner supplied the name ZHANG Yifan Charles and explicitly requested deployment to GitHub.

- Mark the supplied identity and current neutral site introduction as approved for publication. Do not invent biography, credentials, projects, or contacts. Adapt the profile guard to the current introduction-based design: an unused headline and optional biography are not required.
- Keep About / Blog / Project visible in the public header. Always generate both archives with honest empty messages when no real content exists. This supersedes the earlier hide-empty-archive rule. Development demos remain excluded from production.
- The deployment workflow runs the necessary static build and profile publication guard, without the test suite, Astro check, output checker, or browser validation requested to be skipped by the owner.
- Preserve the monochrome desktop design and existing article/project URLs.
- At preparation time GitHub CLI authentication was invalid and SSH had no accepted key. A GitHub login is required before inspecting or creating the destination repository; no remote publication has been claimed.

## 2026-10-23 — Project navigation

- Add Project immediately after Blog in the centered header, linking to the existing project archive when visible projects exist.
- Use Blog as the public article label, including the homepage link. Do not add a separate Writing entry; retain existing article URLs.
- Widen the centered navigation track to fit three links while preserving its alignment and the monochrome layout.
- No tests, builds, or browser validation were run, as requested.

## 2026-10-23 — Reference layout with the approved monochrome palette

The owner approved adapting Nathan Chen's layout while preserving the current white background and black text. This supersedes the earlier 760px homepage and its writing/project sections.

- Separate the full-width header from the centered reading column: name on the left, About / Blog in the center, configured contact links on the right. Do not invent social accounts or display empty links.
- Use a 650px desktop column, 17px serif body text, a greeting at body size, and short paragraphs with 17px spacing. Use local Georgia / Times fonts to avoid adding external font requests.
- Make the homepage the personal introduction. Reuse it on the existing About route. Optional biography paragraphs, beliefs, interests, current focus, CV, and contact links come from the profile data; empty sections are omitted.
- Put writing on the separate Blog page, retaining `/writing/` and all existing article URLs. Use date-left/title-right rows and a small monochrome topic legend. Retain explicit Sample labels on development examples.
- Keep projects accessible through a plain link in the introduction rather than a homepage list. Remove the copyright block in favor of compact Home / RSS footer links.
- Preserve the white background and black text, including links and code. Add no particles, colored tags, external font dependencies, or mobile breakpoints.
- Per the owner's continuing instruction, do not run tests, production builds, or browser validation. No such checks were run for this revision.

## 2026-10-23 — Minimal black-and-white revision

The owner rejected the decorative layout and requested a much simpler personal homepage: white background, black text, clear information. This supersedes the warm white and green visual direction below.

- Use a fixed 760px desktop column with ordinary text navigation and modest headings.
- Lead with the person's name and a short introduction; show writing and projects as plain lists.
- Remove orbital illustrations, project artwork, colored accents, oversized slogans, numbering, card treatments, archive filters, the preview banner, and the promotional footer.
- Keep sample items explicitly marked as Sample. No personal identity or biography has been invented.
- Apply the same typography and monochrome styling to archives, About, and article pages.
- Retain the English-only and desktop-only scope. No tests, builds, or browser verification were run, as requested.

## 2026-10-23 — English desktop revision

The owner clarified that the website must be entirely in English and does not need a mobile implementation. This supersedes the earlier Chinese-interface and mobile-layout choices.

- Translate all public-facing page copy, navigation, accessibility labels, dates, RSS language metadata, and sample content into English.
- Set the page language and article language default to English.
- Remove the dedicated mobile menu, mobile table-of-contents behavior, and tablet/mobile stylesheet overrides.
- Adjust display typography for English text while retaining the warm white and green desktop design.
- Preserve the existing distinction between local demo content and published personal material.
- Do not run further tests, production builds, or browser validation for this revision, per the owner's instruction. Previous checks do not establish the correctness of this revised version.
- Move the previous Chinese build and preview screenshots into the workspace's intermediate `work/` folder so they are not presented as current deliverables.

Astro, Markdown content collections, static output, and the GitHub Pages deployment workflow remain the chosen architecture. No remote publication has been performed. Personal identity, biography, and the destination repository remain unspecified.
