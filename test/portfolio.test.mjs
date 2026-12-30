import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
  optimizeDeps: { noDiscovery: true },
})
after(() => vite.close())
const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
const { projects, labProjects } = await vite.ssrLoadModule('/src/projects.ts')
const { shouldShowIntro } = await vite.ssrLoadModule('/src/Splash.tsx')
const expected = ['Komplace', 'Komed', 'Komstore', 'WMS', '126 POS', 'ApprovalHub', 'Accurate Migration', 'Shanza Florist']

test('Only selected work and public destinations are listed', async () => {
  assert.deepEqual(projects.map(p => p.name), expected)
  assert.deepEqual(labProjects.map(p => p.name), ['WMS', '126 POS', 'ApprovalHub', 'Accurate Migration'])
  const hosts = new Set(['komplace.id', 'komerce.id', 'linggatech.com', 'shanza-florist.com'])
  for (const project of projects) {
    for (const { url } of project.links) assert.ok(hosts.has(new URL(url).hostname))
  }
  assert.doesNotMatch(JSON.stringify(projects), /github|repos|\/blob\//i)
  assert.doesNotMatch(await readFile('index.html', 'utf8'), /github/i)
})

for (const lang of ['en', 'id']) {
  test(`Page renders in ${lang} with working anchors and no repository links or replay button`, () => {
    globalThis.location = { hash: '#process' }
    globalThis.localStorage = { getItem: () => lang }
    const html = renderToStaticMarkup(createElement(App))
    assert.equal(html.match(/<article /g).length, expected.length)
    assert.doesNotMatch(html, /github|#archive|Replay intro|Putar intro/i)
    const navigation = html.match(/<nav\b.*?<\/nav>/s)[0]
    assert.deepEqual([...navigation.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
      ['home', 'work', 'experience', 'about', 'contact'])
    for (const id of ['experience', 'systems', 'toolkit', 'process', 'lab']) {
      assert.ok(html.includes(`id="${id}"`))
    }
    assert.equal(html.match(/class="role"/g).length, 12)
    assert.ok(html.includes('PT Sinergi Insan Andalan'))
    assert.ok(html.includes(lang === 'en' ? 'Feb 2026 – Present' : 'Feb 2026 – Sekarang'))
    assert.doesNotMatch(html, /CV_Hendra|Lingga WMS|AccPOS/i)
    for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes(`id="${anchor}"`), anchor)
    }
    assert.ok(html.includes(lang === 'en' ? 'Read the case study' : 'Baca studi kasus'))
    assert.equal(html.match(/<li>/g).length, 3)
  })
}

test('Intro plays on reload, including when the URL contains an anchor', t => {
  globalThis.location = { hash: '#process' }
  const navigation = t.mock.method(performance, 'getEntriesByType', () => [{ type: 'reload' }])
  assert.equal(shouldShowIntro(), true)
  navigation.mock.mockImplementation(() => [{ type: 'navigate' }])
  assert.equal(shouldShowIntro(), false)
  globalThis.location.hash = ''
  assert.equal(shouldShowIntro(), true)
})
