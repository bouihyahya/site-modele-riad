import { defineConfig } from 'astro/config';
import config from './client.config.json' with { type: 'json' };

// Site 100 % statique : chaque page est un vrai fichier HTML, lisible par Google.
// SITE_URL et BASE_PATH servent pour la version de test sur GitHub Pages
// (ex. https://compte.github.io/site-modele-riad). Sur le vrai domaine du client, on ne les met pas.
export default defineConfig({
  site: process.env.SITE_URL || config.site.url,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  output: 'static',
});
