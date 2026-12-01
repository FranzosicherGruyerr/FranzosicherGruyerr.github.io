import { defineConfig } from 'astro/config';

// Compatible avec GitHub Pages (racine ou sous-dossier de dépôt)
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
});
