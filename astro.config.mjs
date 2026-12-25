// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Dominio principal: iasdeldorado.com (.org se reserva para redirigir).
export default defineConfig({
  site: 'https://iasdeldorado.com',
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
