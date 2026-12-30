import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import { deploymentLocation } from './scripts/deployment.mjs';
import remarkSiteLinks from './scripts/remark-site-links.mjs';
import remarkNoteSource from './scripts/remark-note-source.mjs';
const location = deploymentLocation();
const unlisted = ['404', 'about', 'new'].map((page) => `${location.base.replace(/\/$/, '')}/${page}`);
export default defineConfig({
  ...location,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !unlisted.includes(new URL(page).pathname.replace(/\/$/, '')) })],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkNoteSource, [remarkSiteLinks, { base: location.base }]],
      rehypePlugins: [[rehypeKatex, { strict: 'warn', throwOnError: false }]],
    }),
    shikiConfig: { theme: 'github-light', wrap: false },
  },
});
