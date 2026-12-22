import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://honneresearch.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  redirects: { '/areas-of-work': '/our-research' },
  integrations: [sitemap()],
});
