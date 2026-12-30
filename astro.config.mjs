import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkNoteSource from './src/lib/remark-note-source.ts';
import { site } from './src/site.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // When a page moves, add its old address here so that existing links keep working.
  redirects: { '/about': '/' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/new/') })],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath, remarkNoteSource],
      rehypePlugins: [[rehypeKatex, { strict: 'warn', throwOnError: false }]],
    }),
  },
  security: {
    // The writing page keeps a GitHub key in the browser, so no page may run a script that is not part of the site,
    // even one pasted into a note, or send data anywhere but GitHub. Formulas need inline styles.
    csp: {
      directives: ["object-src 'none'", "base-uri 'none'", "form-action 'self'", "connect-src 'self' https://api.github.com"],
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
});
