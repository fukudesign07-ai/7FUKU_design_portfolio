import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const rawSiteUrl =
    env.VITE_SITE_URL ||
    env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    'https://7fuku-design.com';
  const siteOrigin = rawSiteUrl.startsWith('http')
    ? rawSiteUrl.replace(/\/+$/, '')
    : `https://${rawSiteUrl.replace(/\/+$/, '')}`;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'no-big-deal-ogp-origin',
        transformIndexHtml: {
          order: 'pre',
          handler(html, ctx) {
            if (ctx.filename && ctx.filename.includes('no-big-deal')) {
              return html.replace(/https:\/\/7fuku-design\.com/g, siteOrigin);
            }
            return html;
          },
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          noBigDeal: path.resolve(__dirname, 'no-big-deal/index.html'),
        },
      },
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
