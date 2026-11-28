// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

/**
 * Map a page URL to the source file(s) that produce it, so the sitemap can
 * report a real "last modified" date per page.
 * @param {string} pathname
 * @returns {string[]}
 */
function sourceFilesFor(pathname) {
  const clean = pathname.replace(/^\/|\/$/g, '');
  const [section, slug] = clean.split('/');
  if (slug && section === 'practice-areas') return [`src/content/practice-areas/${slug}.mdx`, `src/content/practice-areas/${slug}.md`];
  if (slug && section === 'attorneys') return [`src/content/attorneys/${slug}.md`, `src/content/attorneys/${slug}.mdx`];
  if (!clean) return ['src/pages/index.astro'];
  return [`src/pages/${clean}.astro`, `src/pages/${clean}/index.astro`];
}

/**
 * Last git commit date of a file, falling back to its modification time.
 * @param {string} pathname
 * @returns {string | undefined}
 */
function lastModified(pathname) {
  const file = sourceFilesFor(pathname).find((f) => existsSync(f));
  if (!file) return undefined;
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
    if (iso) return iso;
  } catch {}
  return statSync(file).mtime.toISOString();
}

// https://astro.build/config
export default defineConfig({
  // Change this to your production domain — used for canonical URLs, Open Graph and the sitemap.
  site: 'https://juris-astro-theme.netlify.app',
  // All URLs end in "/" (e.g. /about/) so each page has a single canonical address.
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const lastmod = lastModified(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  prefetch: {
    prefetchAll: true,
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['300 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Source Serif 4',
      cssVariable: '--font-source-serif',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
