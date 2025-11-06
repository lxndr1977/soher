// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
   base: '',

   vite: {
      plugins: [tailwindcss()]
   },

   site: 'https://sohermaquinas.com.br',
   integrations: [
      sitemap({
         i18n: {
            defaultLocale: 'pt-BR',
            locales: {
               'pt-BR': 'pt-BR',
               en: 'en-US',
               es: 'es-ES',
            },
         },
      }),
   ],

   i18n: {
      locales: ["pt-br", "es"],
      defaultLocale: "pt-br",
      routing: {
         prefixDefaultLocale: false
      }
   }
});