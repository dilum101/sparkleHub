import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { PRERENDER_ROUTES } from './src/lib/pageSeo'
import { DEFAULT_OG_IMAGE, SITE_URL, type SeoOptions } from './src/lib/seoConfig'

export default defineConfig({
  plugins: [react(), prerenderSeo()],
  // Allow VS Code port-forwarding (Dev Tunnels) URLs to reach the local server.
  server: { allowedHosts: ['.devtunnels.ms'] },
  preview: { allowedHosts: ['.devtunnels.ms'] },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:   ['react', 'react-dom'],
          emailjs:  ['@emailjs/browser'],
          icons:    ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
    target: 'es2015',
  },
})

/**
 * SEO pre-rendering (build only).
 *
 * The site is a single-page app: without this, every URL returns the same
 * index.html, so crawlers that don't run JavaScript (Facebook, WhatsApp,
 * LinkedIn previews — and Google's first pass) see the same title and tags
 * on every page. After the build, this writes one HTML file per page with
 * that page's title, description, canonical, Open Graph/Twitter tags and
 * JSON-LD already in <head> (from src/lib/pageSeo.ts), then:
 *   - index.html            → the landing page (/)
 *   - _pages/<path>.html    → every other page, served via _redirects rewrites
 *   - app.html              → plain shell, the fallback for any other URL
 *   - sitemap.xml           → generated from the same page list
 * The app still boots normally on top; useSeo() keeps tags right while browsing.
 */
function prerenderSeo(): Plugin {
  let outDir = 'dist'
  return {
    name: 'primeora-prerender-seo',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const shell = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const write = (rel: string, content: string) => {
        const file = path.join(outDir, rel)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, content)
      }

      write('app.html', shell)

      const rewrites: string[] = []
      for (const { seo } of PRERENDER_ROUTES) {
        const html = withSeo(shell, seo)
        if (seo.path === '/') {
          write('index.html', html)
        } else {
          write(`_pages${seo.path}.html`, html)
          rewrites.push(`${seo.path}  /_pages${seo.path}.html  200`)
        }
      }

      // _redirects: keep the 301s, add one rewrite per pre-rendered page, then
      // the SPA fallback (now the plain shell) — first match wins.
      const redirectsFile = path.join(outDir, '_redirects')
      const redirects = fs.readFileSync(redirectsFile, 'utf8')
      const fallback = /^\/\*\s+\/index\.html\s+200\s*$/m
      if (!fallback.test(redirects)) throw new Error('prerender-seo: SPA fallback line not found in _redirects')
      fs.writeFileSync(
        redirectsFile,
        redirects.replace(
          fallback,
          ['# Pre-rendered pages (generated at build by vite.config.ts)', ...rewrites, '', '/*    /app.html   200'].join('\n'),
        ),
      )

      const today = new Date().toISOString().slice(0, 10)
      write(
        'sitemap.xml',
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...PRERENDER_ROUTES.map(
            ({ seo, changefreq, priority }) =>
              `  <url><loc>${SITE_URL}${seo.path}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority.toFixed(1)}</priority></url>`,
          ),
          '</urlset>',
          '',
        ].join('\n'),
      )

      this.info?.(`pre-rendered ${PRERENDER_ROUTES.length} pages + sitemap.xml`)
    },
  }
}

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Put one page's SEO tags into the HTML shell. */
function withSeo(shell: string, seo: SeoOptions): string {
  const url = `${SITE_URL}${seo.path}`
  const image = seo.image ?? DEFAULT_OG_IMAGE
  let html = shell.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(seo.title)}</title>`)

  const extra: string[] = []
  const meta = (attr: 'name' | 'property', key: string, value: string) => {
    const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`
    const existing = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`)
    if (existing.test(html)) html = html.replace(existing, tag)
    else extra.push(tag)
  }
  meta('name', 'description', seo.description)
  meta('property', 'og:title', seo.title)
  meta('property', 'og:description', seo.description)
  meta('property', 'og:url', url)
  meta('property', 'og:image', image)
  meta('property', 'og:site_name', seo.siteName ?? 'PRIMEORA')
  meta('name', 'twitter:title', seo.title)
  meta('name', 'twitter:description', seo.description)
  meta('name', 'twitter:image', image)

  extra.push(`<link rel="canonical" href="${escapeAttr(url)}" />`)
  if (seo.jsonLd) {
    // data-page-ld lets useSeo() replace it in the browser instead of duplicating it.
    const json = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')
    extra.push(`<script type="application/ld+json" data-page-ld="1">${json}</script>`)
  }
  return html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
}
