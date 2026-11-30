// Writes static HTML for every route into dist/ so the first paint doesn't wait for JS.
// Runs after `vite build` and `vite build --ssr src/entry-server.js --outDir dist-ssr`.
import fs from 'node:fs'
import { headFor, render, routes, site } from '../dist-ssr/entry-server.js'

const mount = '<div id="app"></div>'
const entry = /<script type="module" crossorigin src="([^"]+)"><\/script>/
let template = fs.readFileSync('dist/index.html', 'utf8')
if (!template.includes(mount) || !entry.test(template))
  throw new Error('dist/index.html is missing the app mount or the entry script')

// The HTML is already rendered, so hydrate after load and keep the bundle off the LCP path.
template = template.replace(
  entry,
  `<script type="module">const go = () => import('$1');
document.readyState === 'complete' ? go() : addEventListener('load', go)</script>`
)

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Link previews (LinkedIn, X) don't run JS, so each page needs its own head in the HTML.
function withHead(html, url) {
  const { title, description, image } = headFor(url)
  const tags = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${esc(description)}">`
    ],
    [
      /<meta property="og:url" content="[^"]*">/,
      `<meta property="og:url" content="${site}${url}">`
    ],
    [
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${esc(title)}">`
    ],
    [
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${esc(description)}">`
    ],
    [
      /<meta property="og:image" content="[^"]*">/,
      `<meta property="og:image" content="${site}${image}">`
    ]
  ]
  for (const [tag, value] of tags) {
    if (!tag.test(html)) throw new Error(`index.html is missing ${tag}`)
    html = html.replace(tag, () => value)
  }
  // The 1200x630 size in index.html is og-image.png's; project screenshots differ.
  if (image !== '/og-image.png')
    html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
  return html
}

for (const url of routes) {
  const html = withHead(template, url).replace(mount, `<div id="app">${await render(url)}</div>`)
  // projects/x.html, not projects/x/index.html: hosts serve it at /projects/x without a slash redirect.
  const file = `dist${url === '/' ? '/index' : url}.html`
  fs.mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  fs.writeFileSync(file, html)
  console.log('prerendered', file)
}

fs.rmSync('dist-ssr', { recursive: true })
