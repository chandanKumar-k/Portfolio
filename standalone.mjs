// Run after "npm run build" in source/. No third-party packaging dependencies.
import { readFileSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
import assert from 'node:assert/strict'

const dist = new URL('./source/dist/', import.meta.url)
const read = name => readFileSync(new URL(name, dist))
const types = { '.webp': 'image/webp', '.svg': 'image/svg+xml', '.html': 'text/html',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.txt': 'text/plain' }
const data = name => 'data:' + types[extname(String(name))] + ';base64,' + read(name).toString('base64')
let html = read('index.html').toString()
const entry = html.match(/<script type="module"[^>]* src="([^"]+)"><\/script>/)
const sheet = html.match(/<link rel="stylesheet"[^>]* href="([^"]+)"[^>]*>/)
assert.ok(entry && sheet, 'Expected one compiled entry and stylesheet')
let js = read(entry[1]).toString()
const css = read(sheet[1]).toString().replace(/url\(["']?([^"')]+)["']?\)/g, (_, path) =>
  'url(' + data(new URL(path, new URL(sheet[1], dist))) + ')')

// Resolve the variable landscape paths used by the React and WebGL layers.
// Fail if a change to the source or minifier requires a new rule.
const assets = ['day.webp','night.webp','day-mobile.webp','night-mobile.webp',
  'gemini-for-bharat.webp','dispatch.html','Chandan-Kumar-K-Resume.pdf']
const embedded = Object.fromEntries(assets.map(name => ['./' + name, data(name)]))
let matches = 0
js = js.replace(/"\.\/(?:day|night)"\+[\w$]+|\([^()]*\?"\.\/night":"\.\/day"\)\+\([^()]*\?"-mobile\.webp":"\.webp"\)/g, path => {
  matches++
  return 'horizonMedia[' + path + ']'
})
assert.equal(matches, 3, 'Expected two hero images and a water texture')
for (const name of assets.slice(4)) {
  const path = JSON.stringify('./' + name)
  assert.ok(js.includes(path), name)
  js = js.replaceAll(path, 'horizonMedia[' + path + ']')
}
// Blob URLs support the simulator and full-size certificate in new tabs.
const init = `
const horizonMedia = ${JSON.stringify(embedded)}
for (const key of ['./dispatch.html', './gemini-for-bharat.webp']) {
  const [header, raw] = horizonMedia[key].split(',')
  const bytes = Uint8Array.from(atob(raw), char => char.charCodeAt(0))
  horizonMedia[key] = URL.createObjectURL(new Blob([bytes], { type: header.slice(5,-7) }))
}
`
const code = '(() => {\n"use strict";\n' + init + js + '\n})();'
html = html.replace(entry[0], '').replace(sheet[0], () => '<style>' + css + '</style>')
  .replace('./mark.svg', data('mark.svg'))
  .replace('</body>', () => '<script>' + code.replace(/<\/script/gi,'<\\/script') + '</script>\n</body>')
  .replace('</head>', () => '<link rel="license" href="' + data('THIRD-PARTY.txt') + '">\n</head>')
writeFileSync(new URL('index.html', import.meta.url), html)
