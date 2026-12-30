// Run with node --test verify.mjs from the repository root.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { Script } from 'node:vm'

const read = path => readFileSync(new URL(path, import.meta.url))
const bytes = read('./index.html')
const html = bytes.toString('utf8')
const source = read('./source/src/main.tsx').toString()
const asset = name => read('./source/public/' + name)

test('the standalone release is byte-identical to the reviewed file', () => {
  const expected = 'ab42a36664ae538c7d700febdb283b300677058ff4354934b2dc1683c7eb676d'
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected)
})

test('both inline scripts parse and the portfolio needs no external startup files', () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
  assert.equal(scripts.length, 2)
  for (const [, code] of scripts) new Script(code)
  const shell = html.replace(/<script>[\s\S]*?<\/script>/gi, '')
  assert.ok(!/<(?:script|link|img)\b[^>]*\b(?:src|href)=["'](?!data:)/i.test(shell))
  const urls = [...shell.matchAll(/url\(["']?([^)"']+)/g)]
  assert.ok(urls.length > 0 && urls.every(([, url]) => url.startsWith('data:')))
})

test('all public assets are embedded intact, including the résumé and simulator', () => {
  const files = readdirSync(new URL('./source/public/', import.meta.url))
  for (const file of files) {
    assert.ok(html.includes(asset(file).toString('base64')), file)
  }
  assert.ok(asset('Chandan-Kumar-K-Resume.pdf').toString('ascii', 0, 5) === '%PDF-')
  assert.ok(asset('dispatch.html').includes('Ask Milo'))
})

test('the main page keeps the name, theme switch and expandable certificate', () => {
  for (const label of ['Chandan Kumar K', 'ck-mode', 'GhostMerge', 'LastSeat',
    'DriveDesk', 'Bengaluru Ride Dispatch', 'Gemini for Bharat Challenge']) {
    assert.ok(html.includes(label), label)
  }
  const panel = source.match(/<details id="certifications">[\s\S]*?<\/details>/)
  assert.ok(panel && panel[0].includes('<BharatCertificate />'))
  assert.equal(source.split('<BharatCertificate />').length - 1, 1)
  assert.ok(source.includes('gemini-for-bharat.webp'))
  assert.ok(source.includes("light ? 'dark' : 'light'"))
})
