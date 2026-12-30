import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createServer } from 'vite'
import { createElement, act, StrictMode } from 'react'

test('A saved theme takes precedence before React loads, even on a deep link', async () => {
  const html = await readFile('index.html', 'utf8')
  for (const [saved, prefersDark, expected] of [
    ['dark', false, 'dark'], ['light', true, 'light'], [null, true, 'dark'], ['invalid', false, 'light'],
  ]) {
    const { window } = new JSDOM(html, {
      url: 'http://localhost/#work',
      runScripts: 'dangerously',
      beforeParse(window) {
        window.matchMedia = () => ({ matches: prefersDark })
        if (saved) window.localStorage.setItem('theme', saved)
      },
    })
    assert.equal(window.document.documentElement.dataset.theme, expected)
    window.close()
  }
})

test('Motion, demo navigation and reduced motion in the mounted app', async t => {
  const dom = new JSDOM('<div id="root"></div>', {
    pretendToBeVisual: true,
    url: 'http://localhost/#work',
  })
  const { window } = dom
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  for (const name of [
    'Window', 'window', 'document', 'location', 'history', 'localStorage', 'Element', 'HTMLElement',
    'HTMLAnchorElement', 'SVGElement', 'Node', 'MutationObserver', 'SVGSVGElement',
    'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame',
  ]) globalThis[name] = window[name]

  // jsdom has no layout engine or native modal implementation.
  window.ResizeObserver = window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = window.ResizeObserver
  globalThis.IntersectionObserver = window.IntersectionObserver
  window.HTMLElement.prototype.scrollIntoView = window.HTMLElement.prototype.scrollTo = () => {}
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
  window.HTMLDialogElement.prototype.close = function () { this.open = false }
  const page = window.document.documentElement
  Object.defineProperty(document, 'scrollingElement', { value: page })
  Object.defineProperty(page, 'scrollHeight', { value: 8000 })
  Object.defineProperty(page, 'clientHeight', { value: window.innerHeight })
  Object.defineProperty(page, 'clientWidth', { value: window.innerWidth })
  window.scrollTo = ({ top }) => {
    window.scrollY = page.scrollTop = top
    window.dispatchEvent(new window.Event('scroll'))
  }
  const preference = Object.assign(new window.EventTarget(), { matches: false })
  preference.addListener = fn => preference.addEventListener('change', fn)
  preference.removeListener = fn => preference.removeEventListener('change', fn)
  const darkScheme = Object.assign(new window.EventTarget(), { matches: false })
  window.matchMedia = query => query === '(prefers-color-scheme: dark)' ? darkScheme : preference

  const vite = await createServer({
    appType: 'custom',
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { createRoot } = await import('react-dom/client')
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const get = selector => document.querySelector(selector)
  const click = async el => {
    assert.ok(el)
    await act(async () => el.click())
  }
  const root = createRoot(get('#root'))
  t.after(async () => {
    await act(async () => root.unmount())
    window.close()
  })
  await act(async () => root.render(createElement(StrictMode, null, createElement(App))))
  await t.test('The switch follows the system until a visitor chooses a theme', async () => {
    const toggle = get('button[aria-label="Dark mode"]')
    const systemChange = matches => act(() => {
      darkScheme.matches = matches
      darkScheme.dispatchEvent(new window.Event('change'))
    })
    assert.equal(toggle.getAttribute('aria-pressed'), 'false')
    await systemChange(true)
    assert.equal(page.dataset.theme, 'dark')
    assert.equal(toggle.getAttribute('aria-pressed'), 'true')
    assert.equal(localStorage.getItem('theme'), null)
    await click(toggle)
    assert.equal(page.dataset.theme, 'light')
    assert.equal(localStorage.getItem('theme'), 'light')
    await systemChange(false)
    await systemChange(true)
    assert.equal(page.dataset.theme, 'light')
    await click(toggle)
    assert.equal(page.dataset.theme, 'dark')
    assert.equal(localStorage.getItem('theme'), 'dark')
  })
  assert.ok(get('html.lenis'))
  assert.equal(get('.scroll').hash, '#work')
  assert.equal(get('.actions .primary').hash, '#work')
  assert.equal(get('.hero').nextElementSibling, get('#work'))
  const mark = get('.brand-flight')
  const tail = get('.brand-tail path')
  assert.ok(!tail.getAttribute('d'))
  const planet = mark.querySelector('circle[stroke]')
  assert.equal(mark.closest('a').hash, '#home')
  assert.equal(get('.brand').textContent, 'hennndev')
  const docked = planet.getAttribute('cx')
  get('.brand').getBoundingClientRect = () => ({ left: 80 })
  get('.brand-dock').getBoundingClientRect = () => ({ left: 77, top: 21, width: 46, height: 42 })
  const anchors = ['home', 'work', 'experience', 'about', 'contact']
  anchors.forEach((id, i) => {
    get('#' + id).getBoundingClientRect = () => ({ top: i * 1500 - window.scrollY, height: 1500 })
  })
  await act(() => window.dispatchEvent(new window.Event('resize')))
  await t.test('The monogram crosses both ways in the gaps and turns continuously', async () => {
    const { measureRoute, flightAt } = await vite.ssrLoadModule('/src/flight.ts')
    const route = measureRoute(get('.brand-dock'), [get('#work'), get('#experience')])
    const at = scroll => flightAt(scroll, 7000, route)
    const x = scroll => at(scroll).x + route.originX
    const [out, back] = route.crossings
    assert.equal(x(0), route.originX)
    assert.equal(at(0).y, 0)
    assert.equal(at(0).scale, 1)
    assert.ok(x(out.start) < 80 && x(out.end) > window.innerWidth - 80)
    assert.ok(x(back.start) > window.innerWidth - 80 && x(back.end) < 80)
    for (const { start, end, gap } of route.crossings) {
      const middle = (start + end) / 2
      assert.ok(Math.abs(x(middle) - window.innerWidth / 2) < 1)
      assert.ok(Math.abs(at(middle).y + route.originY + middle - gap) < 1)
      for (const turn of [start, end]) {
        const a = at(turn - .01)
        const b = at(turn + .01)
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 1)
      }
    }
  })
  assert.ok(get('.scroll-progress'))
  const frame = () => new Promise(resolve => window.requestAnimationFrame(resolve))
  await act(async () => {
    window.scrollTo({ top: 240 })
    await frame()
    await frame()
    await frame()
  })
  assert.match(get('.drift').style.transform, /rotate\(/)
  assert.match(mark.style.transform, /translateX\(-.*translateY\(\d/)
  assert.notEqual(planet.getAttribute('cx'), docked)
  assert.ok(get('nav a[href="#home"][aria-current="location"]'))
  assert.match(get('.scroll-progress').style.transform, /scaleX\(0\.0[1-9]/)
  await act(async () => {
    for (let i = 0; i < 10 && !tail.getAttribute('d'); i++) await frame()
  })
  assert.match(tail.getAttribute('d'), /^M.+Q.+Z$/)
  assert.doesNotMatch(tail.getAttribute('d'), /NaN|Infinity/)
  await act(async () => {
    window.dispatchEvent(new window.WheelEvent('wheel', { deltaY: 200, cancelable: true }))
    await frame()
    await frame()
  })
  assert.ok(window.scrollY > 240 && window.scrollY < 440, 'Lenis interpolates wheel scroll')
  await act(() => window.scrollTo({ top: 1500 }))
  assert.ok(get('nav a[href="#work"][aria-current="location"]'))
  assert.equal(document.querySelectorAll('nav [aria-current]').length, 1)
  assert.equal(document.querySelectorAll('.orbiter').length, 4)
  assert.equal(document.querySelectorAll('.project').length, 8)
  assert.equal(get('.early').open, false)
  await click(get('.early summary'))
  assert.equal(get('.early').open, true)
  assert.equal(document.querySelectorAll('.early .role').length, 8)
  await click(get('.early summary'))
  await click(get('.menu-button'))
  assert.equal(get('.menu-button').getAttribute('aria-expanded'), 'true')
  await click(get('#navigation a[href="#experience"]'))
  assert.equal(location.hash, '#experience')
  assert.equal(get('.menu-button').getAttribute('aria-expanded'), 'false')
  await click(get('.project-filters button:last-child'))
  assert.equal(document.querySelectorAll('.project').length, 5)
  const migration = [...document.querySelectorAll('.project button')].find(el => el.textContent === 'Accurate Migration')
  await click(migration)
  assert.ok(get('.case-dialog[open]'))
  assert.ok(get('html.lenis-stopped'))
  await click(get('.case-dialog a[href="#lab"]'))
  assert.equal(location.hash, '#lab')
  assert.equal(get('.case-dialog[open]'), null)
  assert.equal(get('html.lenis-stopped'), null)
  assert.match(get('#experiment').textContent, /Accurate Migration/)
  await click(get('#experiment button'))
  assert.match(get('#experiment').textContent, /Duplicate/)
  assert.match(get('#experiment').textContent, /2 \/ 3/)
  await click(get('#experiment button'))
  assert.match(get('#experiment').textContent, /3 \/ 3/)
  assert.match(get('#experiment').textContent, /INV-019 → INV-021/)
  await click(get('#experiment button'))
  assert.match(get('#experiment').textContent, /0 \/ 3/)
  await click(get('button[lang="id"]'))
  assert.equal(get('button[aria-label="Mode gelap"]').title, 'Aktifkan mode terang')
  for (const route of document.querySelectorAll('#systems .route')) {
    await click(route)
    assert.ok(get('.lab-label').textContent.includes(route.querySelector('strong').textContent))
  }
  assert.match(get('#experiment').textContent, /Mulai simulasi/)
  await act(async () => {
    preference.matches = true
    preference.dispatchEvent(new window.Event('change'))
  })
  assert.equal(get('html.lenis'), null)
  assert.equal(get('.scroll-progress'), null)
  assert.equal(get('.brand-flight'), null)
  assert.equal(get('.brand-tail'), null)
  assert.ok(get('.brand[href="#home"] img[src="/mark.svg"]'))
  assert.equal(get('.orbiter'), null)
  await t.test('Reduced motion skips the reveal and blocked storage still allows a local switch', async t => {
    const reveal = document.startViewTransition = t.mock.fn()
    t.mock.method(window.Storage.prototype, 'setItem', () => { throw new Error('Storage disabled') })
    await click(get('button[aria-label="Mode gelap"]'))
    assert.equal(reveal.mock.callCount(), 0)
    assert.equal(page.dataset.theme, 'light')
    assert.equal(localStorage.getItem('theme'), 'dark')
  })
})
