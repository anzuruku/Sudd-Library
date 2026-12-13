import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Newest dateAdded for every page that lists resources (subject, class, level, home).
const resourceDir = new URL('./src/content/resources/', import.meta.url);
const lastAdded = new Map();
for (const file of readdirSync(resourceDir).filter((f) => f.endsWith('.json'))) {
  const r = JSON.parse(readFileSync(new URL(file, resourceDir), 'utf8'));
  const date = new Date(r.dateAdded).toISOString();
  const paths = ['/', `/${r.level}/`, `/${r.level}/${r.classSlug}/`, `/${r.level}/${r.classSlug}/${r.subjectSlug}/`];
  for (const path of paths) {
    if (!lastAdded.has(path) || date > lastAdded.get(path)) lastAdded.set(path, date);
  }
}
const isSubjectPage = (path) => /^\/(primary|secondary|aes)\/[^/]+\/[^/]+\/$/.test(path);

export default defineConfig({
  // Update this if a custom domain is attached later — OG tags and canonical URLs read from this.
  site: 'https://sudd-library.pages.dev',
  output: 'static',
  integrations: [
    sitemap({
      // Leave out subject pages that have no files yet (they are also marked noindex).
      filter: (page) => {
        const { pathname } = new URL(page);
        return !isSubjectPage(pathname) || lastAdded.has(pathname);
      },
      serialize: (item) => {
        const lastmod = lastAdded.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    })
  ]
});
