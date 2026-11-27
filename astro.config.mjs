import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site 100 % statique : `npm run build` produit le dossier dist/, à déposer tel quel sur l'hébergement.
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
