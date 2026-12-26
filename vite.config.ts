import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';

const define={'process.env.GOOGLE_MAPS_KEY':JSON.stringify(process.env.GOOGLE_MAPS_KEY||'')};

export default defineConfig({
  root: resolve('client'),
  publicDir: resolve('public'),
  plugins: [
    react(),
    {
      name: 'inject-botpress',
      transformIndexHtml() {
        return [
          {
            tag: 'link',
            attrs: { rel: 'stylesheet', href: 'https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css' },
            injectTo: 'head'
          },
          {
            tag: 'script',
            attrs: { src: 'https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.js' },
            injectTo: 'body'
          },
          {
            tag: 'script',
            children: `fetch("https://vdk-viber-runtime-prod.bot.botpress.host/edge/bots/4ecedaf9-5af9-4115-a755-be5e2eb040b6/config")
              .then((res) => res.json())
              .then(({ webchat }) => VdkEdgeWebchat.mount({ ...webchat, mode: "bubble", baseUrl: "https://vdk-viber-runtime-prod.bot.botpress.host", botId: "4ecedaf9-5af9-4115-a755-be5e2eb040b6" }))
              .catch((error) => console.error("Botpress webchat failed to load", error));`,
            injectTo: 'body'
          }
        ];
      }
    }
  ],
  define,
  resolve: { alias: { '@': resolve('.') } },
  build: { outDir: resolve('server/public'), emptyOutDir: true }
});
