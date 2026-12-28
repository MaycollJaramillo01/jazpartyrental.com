import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Las URLs numéricas del sitio anterior (One.com) llevan a su página nueva.
const old = {
  '/446379028': '/rentals/', '/446379028/451095049': '/rentals/',
  '/446379054': '/gallery/', '/446379060': '/book/', '/446403570': '/policies/',
  '/446403077': '/rentals/',
  '/446403077/446481633': '/rentals/bounce-houses/', '/446403077/446403060': '/rentals/bounce-houses/',
  '/446403077/446378884': '/rentals/water-slides/', '/446403077/446403090': '/rentals/combos/',
  '/446403077/446403092': '/rentals/dry-slides/', '/446403077/446403093': '/rentals/tables-and-treats/',
  '/446403077/446403104': '/rentals/tables-and-treats/', '/446403077/446403119': '/rentals/tables-and-treats/',
};

export default defineConfig({
  site: 'https://jazpartyrental.com',
  trailingSlash: 'always',
  redirects: old,
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en-US', es: 'es-US' } }, filter: (p) => !/\/446\d+/.test(p) && !p.includes('/404') })],
});
