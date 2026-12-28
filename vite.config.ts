import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {PAGE_META, SITE_URL} from './src/data/pageMeta';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * GitHub Pages responde 404 en las rutas de la app porque no existe un archivo para ellas, y Google
 * no indexa esas páginas. Genera un HTML por ruta (vigia.html se sirve en /vigia), más el sitemap y robots.txt.
 */
function staticRoutes(): Plugin {
  return {
    name: 'static-routes',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (index?.type !== 'asset') this.error('No se encontró index.html para generar las rutas');
      const template = String(index.source);
      const replace = (html: string, pattern: RegExp, value: string) => {
        if (!pattern.test(html)) this.error(`index.html no contiene ${pattern}`);
        return html.replace(pattern, () => value);
      };

      for (const [route, meta] of Object.entries(PAGE_META)) {
        let html = replace(template, /<title>.*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>\n    <link rel="canonical" href="${SITE_URL}${route}" />`);
        html = replace(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`);
        if (route === '/') index.source = html;
        else this.emitFile({type: 'asset', fileName: `${route.slice(1)}.html`, source: html});
      }

      const urls = Object.keys(PAGE_META).map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n');
      this.emitFile({type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`});
      this.emitFile({type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`});
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), staticRoutes()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Separate vendor chunks so they stay cached across app deploys
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-motion': ['motion/react'],
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      // Allow access via public tunnel hostnames (localtunnel, ngrok) for sharing previews.
      allowedHosts: ['.loca.lt', '.ngrok-free.dev', '.ngrok-free.app', '.ngrok.io', '.ngrok.app'],
    },
  };
});
