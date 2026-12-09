import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The site is static and served at scenra.nsgo.dev, at its root; a deploy may
// pass the address it was given in SITE_URL and BASE_PATH.
const site = process.env.SITE_URL || 'https://scenra.nsgo.dev';
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !/\/404(\/|\.html)?$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
