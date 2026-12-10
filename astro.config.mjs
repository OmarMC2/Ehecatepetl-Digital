import { defineConfig } from 'astro/config';

// Cambia "site" por tu dominio cuando lo compres (sirve para SEO y el sitemap).
export default defineConfig({
  site: 'https://tudominio.mx',
  build: { inlineStylesheets: 'always' },
});
