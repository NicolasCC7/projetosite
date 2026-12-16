import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath, URL } from 'node:url';
import { meta } from './src/content/meta';

/** Injeta título, descrição, Open Graph e JSON-LD a partir de src/content/meta.ts (SEO). */
function seoFromMeta(): Plugin {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'seo-from-meta',
    transformIndexHtml(html) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: meta.person.fullName,
        jobTitle: meta.person.jobTitle,
        description: meta.description,
        url: meta.siteUrl || undefined,
        sameAs: meta.sameAs.filter(Boolean),
      };
      const fonts = meta.fonts.googleFontsUrl
        ? `<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link rel="stylesheet" href="${meta.fonts.googleFontsUrl}" />`
        : '';
      return html
        .replace('%LANG%', meta.lang)
        .replace(
          '<!--SEO-->',
          [
            `<title>${esc(meta.title)}</title>`,
            `<meta name="claude:search" content="${esc(meta.searchSummary)}" />`,
            `<meta name="description" content="${esc(meta.description)}" />`,
            `<meta name="theme-color" content="${meta.theme.bg}" />`,
            `<meta property="og:type" content="website" />`,
            `<meta property="og:title" content="${esc(meta.title)}" />`,
            `<meta property="og:description" content="${esc(meta.description)}" />`,
            meta.siteUrl ? `<link rel="canonical" href="${meta.siteUrl}" />` : '',
            `<meta name="twitter:card" content="summary_large_image" />`,
            `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
            fonts,
          ].join('\n    '),
        );
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), seoFromMeta(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    chunkSizeWarningLimit: 1200,
  },
}));
