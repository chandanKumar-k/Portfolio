import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { Script } from 'node:vm'
import { createHash } from 'node:crypto'

const read = name => readFileSync(new URL(name, import.meta.url))
const html = read('index.html').toString()
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
const shell = html.replace(/<script>[\s\S]*?<\/script>/gi, '')

test('standalone matches the Horizon release', () => {
  assert.equal(createHash('sha256').update(html).digest('hex'), '8954d2099645a860fc143509037bdd48ad257a8e848271dcece84bef8b37de3d')
})
test('standalone scripts parse, and styles and fonts are inline', () => {
  assert.equal(scripts.length, 2)
  for (const [, code] of scripts) new Script(code)
  assert.doesNotMatch(shell, /<(?:script|link|img)\b[^>]*\b(?:src|href)=["'](?!data:)/i)
  const urls = [...shell.matchAll(/url\(["']?([^)"']+)/g)]
  assert.ok(urls.length >= 3 && urls.every(([,url]) => url.startsWith('data:')))
})
test('all artwork, documents, notices and the simulator are embedded byte-for-byte', () => {
  for (const file of readdirSync(new URL('source/public/', import.meta.url))) {
    assert.ok(html.includes(read('source/public/' + file).toString('base64')),file)
  }
  assert.ok(read('source/public/dispatch.html').includes('Ask Milo'))
  assert.ok(read('source/public/Chandan-Kumar-K-Resume.pdf').toString('ascii',0,5) === '%PDF-')
})
test('the landscape, project scenes and theme switch are included', () => {
  for (const phrase of ['Chandan Kumar K','ck-horizon','GhostMerge','LastSeat','DriveDesk',
    'Bengaluru Ride Dispatch','Skip animation','Pause preview','Dark mode','Enter portfolio',
    'Bengaluru traffic','Two streams of passing commits','A theatre fills','An application is scanned']) {
    assert.ok(html.includes(phrase), phrase)
  }
  assert.equal((html.match(/horizonMedia\[.*?\.\/night"/g) || []).length > 0, true)
  assert.doesNotMatch(html, /desk\.webp|panels\.css/)
})
test('the participation certificate is inside the expandable section', () => {
  const source = read('source/src/main.tsx').toString()
  const panel = source.match(/<details id="certifications">[\s\S]*?<\/details>/)
  assert.ok(panel && panel[0].includes('<BharatCertificate />'))
  assert.equal(source.split('<BharatCertificate />').length - 1, 1)
  assert.ok(html.includes('Gemini for Bharat Challenge'))
})
