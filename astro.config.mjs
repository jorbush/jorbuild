import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jorbuild.vercel.app',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'ca'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          ca: 'ca',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          // Use hex-only hashes plus a trailing digit before Astro's `_<transformHash>`
          // suffix so generated image URLs can never form `ad_` / `ad-` and trip ad blockers.
          hashCharacters: 'hex',
          assetFileNames: '_astro/[name].[hash]0[extname]',
        },
      },
    },
  },
});
