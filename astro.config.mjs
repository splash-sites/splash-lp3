import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site da Splash: indexavel. Sem Tailwind, sem integracao alem do sitemap.
export default defineConfig({
  site: 'https://splashsistemas.com.br',
  output: 'static',
  trailingSlash: 'never',
  // inlineStylesheets: 'never' mantem todo CSS em arquivo: a CSP (style-src 'self') bloquearia <style> inline.
  // assetsInlineLimit 0: sem fonte/imagem em base64 (a CSP bloquearia).
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
