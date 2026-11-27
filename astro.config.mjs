import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static site: `npm run build` outputs the dist/ folder, to upload as is to the hosting.
export default defineConfig({
  site: 'https://nicolasloison.ch',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-CH', en: 'en' } },
    }),
  ],
});
