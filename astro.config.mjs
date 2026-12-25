// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Cambia `site` por el dominio definitivo cuando la iglesia lo tenga.
export default defineConfig({
  site: 'https://iasdeldorado.netlify.app',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/gracias') && !page.includes('/og-card')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
