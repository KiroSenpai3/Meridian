import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
const { render, meta, SITE_URL, TAGLINE } = await import('./dist-ssr/entry-server.js')
const template = readFileSync('dist/index.html', 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
for (const [path, [title, desc]] of Object.entries(meta)) {
  const url = SITE_URL + (path === '/' ? '/' : path)
  let head = `<meta name="description" content="${esc(desc)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" /><meta property="og:site_name" content="MERIDIAN" />
<meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${url}" /><meta property="og:image" content="${SITE_URL}/og.png" />
<meta name="twitter:card" content="summary_large_image" />`
  if (path === '/') {
    const alternateName = ['Made by Meridian', 'madebymeridian', 'madebymeridian.in']
    head += `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL + '/', name: 'MERIDIAN', alternateName, publisher: { '@id': SITE_URL + '/#org' } },
      { '@type': 'Organization', '@id': SITE_URL + '/#org', name: 'MERIDIAN', alternateName, url: SITE_URL + '/', slogan: TAGLINE, logo: SITE_URL + '/favicon.png', email: 'madebymeridian.in@gmail.com', sameAs: ['https://www.instagram.com/madebymeridian.in/'] },
    ] })}</script>`
  }
  const html = template.replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`).replace('<!--head-->', () => head).replace('<!--app-->', () => render(path))
  mkdirSync('dist' + path, { recursive: true })
  writeFileSync(`dist${path === '/' ? '' : path}/index.html`, html)
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(meta).map(p => `<url><loc>${SITE_URL}${p}</loc></url>`).join('')}</urlset>`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true })
