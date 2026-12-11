import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** Writes robots.txt and sitemap.xml at build time, using VITE_SITE_URL. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'huna-seo-files',
    apply: 'build',
    generateBundle() {
      const lines = ['User-agent: *', 'Allow: /'];
      if (siteUrl) lines.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: lines.join('\n') + '\n' });
      if (siteUrl) {
        const today = new Date().toISOString().slice(0, 10);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n</urlset>\n`,
        });
      }
    },
  };
}

/** Injects VITE_SITE_URL into index.html; drops absolute-only tags if it is not set. */
function siteUrlHtml(siteUrl: string): Plugin {
  return {
    name: 'huna-site-url',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!siteUrl) {
          html = html
            .replace(/\s*<link rel="canonical"[^>]*>/, '')
            .replace(/\s*<meta property="og:url"[^>]*>/, '');
        }
        return html.replaceAll('__SITE_URL__', siteUrl);
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/$/, '');
  return {
    plugins: [react(), tailwindcss(), siteUrlHtml(siteUrl), seoFiles(siteUrl)],
    build: { target: 'es2020', cssMinify: true },
  };
});
