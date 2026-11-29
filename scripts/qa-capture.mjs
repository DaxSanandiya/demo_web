/**
 * Playwright-based visual QA capture and DOM diagnostics for SOLACE.
 *
 * Uses the locally installed Chrome via playwright-core, so no browser binary
 * download is required. Run with the dev server (or preview server) listening
 * on http://127.0.0.1:4173:
 *
 *   node scripts/qa-capture.mjs
 *
 * Writes screenshots to artifacts/screenshots/ and machine-readable evidence
 * to artifacts/qa-diagnostics.json. Override the outputs with QA_SHOT_DIR and
 * QA_DIAGNOSTICS. It does not substitute for human visual inspection; it
 * captures geometry, loading, interaction and console evidence.
 */
import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const BASE_URL = process.env.QA_URL ?? 'http://127.0.0.1:4173'
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const ROOT = path.resolve(import.meta.dirname, '..')
const SHOT_DIR = path.resolve(ROOT, process.env.QA_SHOT_DIR ?? 'artifacts/screenshots')
const DIAGNOSTICS_PATH = path.resolve(
  ROOT,
  process.env.QA_DIAGNOSTICS ?? 'artifacts/qa-diagnostics.json',
)

const VIEWPORTS = [
  { name: 'narrow-360x800', width: 360, height: 800 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-large-430x932', width: 430, height: 932 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'tablet-834x1112', width: 834, height: 1112 },
  { name: 'desktop-1280x900', width: 1280, height: 900 },
  { name: 'desktop-1440x1000', width: 1440, height: 1000 },
]

const diagnostics = {
  baseUrl: BASE_URL,
  capturedAt: new Date().toISOString(),
  viewports: {},
  interactions: {},
  console: {},
  networkFailures: [],
}

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

await mkdir(SHOT_DIR, { recursive: true })

async function openPage(viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
  })
  const page = await context.newPage()
  const consoleMessages = []
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      consoleMessages.push({ level: message.type(), text: message.text() })
    }
  })
  page.on('pageerror', (error) => {
    consoleMessages.push({ level: 'pageerror', text: String(error) })
  })
  page.on('requestfailed', (request) => {
    diagnostics.networkFailures.push({
      url: request.url(),
      failure: request.failure()?.errorText ?? 'unknown',
    })
  })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page
    .locator('.hero__image')
    .evaluate((img) => (img.complete ? Promise.resolve() : new Promise((r) => img.addEventListener('load', r, { once: true }))))
  // Scroll through the document so every lazy image is requested before probing.
  await page.evaluate(async () => {
    const step = Math.max(400, Math.round(window.innerHeight * 0.8))
    const total = document.documentElement.scrollHeight
    for (let y = 0; y < total; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 70))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    await new Promise((resolve) => setTimeout(resolve, 150))
  })
  await page
    .waitForFunction(
      () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
      null,
      { timeout: 15000 },
    )
    .catch(() => {})
  // `complete` can be true before async decoding has painted an offscreen image
  // into a full-page screenshot. Force decode and wait for two paint frames.
  await page.evaluate(async () => {
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})))
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    )
  })
  await page.waitForTimeout(250)
  return { context, page, consoleMessages }
}

function domProbe() {
  const width = window.innerWidth
  const height = window.innerHeight
  const rect = (selector) => {
    const el = document.querySelector(selector)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return {
      x: Math.round(r.x),
      y: Math.round(r.y),
      w: Math.round(r.width),
      h: Math.round(r.height),
      right: Math.round(r.right),
      bottom: Math.round(r.bottom),
    }
  }

  const overflowing = []
  document.querySelectorAll('body *').forEach((el) => {
    const styles = getComputedStyle(el)
    if (styles.position === 'fixed' || styles.display === 'none') return
    if (el.closest('[aria-hidden="true"]')) return
    const r = el.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) return
    if (r.right > width + 2 || r.left < -2) {
      overflowing.push({
        tag: el.tagName.toLowerCase(),
        className: typeof el.className === 'string' ? el.className.slice(0, 80) : '',
        left: Math.round(r.left),
        right: Math.round(r.right),
      })
    }
  })

  const smallTargets = []
  document.querySelectorAll('a[href], button').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) return
    if (r.height < 44 || r.width < 44) {
      smallTargets.push({
        text: (el.textContent ?? '').trim().slice(0, 40),
        w: Math.round(r.width),
        h: Math.round(r.height),
      })
    }
  })

  const brokenImages = [...document.images]
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.currentSrc || img.src)

  const missingAnchors = [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && href !== '#' && !document.querySelector(href))

  const headings = [...document.querySelectorAll('h1,h2,h3')].map((h) => ({
    level: Number(h.tagName.slice(1)),
    text: (h.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60),
  }))

  const fontStatus = {
    display: document.fonts.check('16px "Bowlby One SC"'),
    body: document.fonts.check('16px "Manrope"'),
    displayFamily: getComputedStyle(document.querySelector('.hero__title')).fontFamily,
  }

  const sections = [...document.querySelectorAll('header, section, footer')].map((s) => {
    const r = s.getBoundingClientRect()
    return {
      id: s.id || s.className.split(' ')[0],
      y: Math.round(r.y + window.scrollY),
      h: Math.round(r.height),
    }
  })

  const boxes = {}
  for (const [key, selector] of Object.entries({
    heroCopy: '.hero__copy',
    heroTitle: '.hero__title',
    heroLede: '.hero__lede',
    heroActions: '.hero__actions',
    heroFigure: '.hero__figure',
    heroFrame: '.hero__frame',
    menuHead: '.menu-section .section-head',
    menuItem1: '.menu-item--1',
    menuItem2: '.menu-item--2',
    menuItem3: '.menu-item--3',
    menuItem4: '.menu-item--4',
    fullIntro: '.full-menu__intro',
    fullGroup1: '.full-menu__group:nth-child(1)',
    fullGroup2: '.full-menu__group:nth-child(2)',
    fullGroup3: '.full-menu__group:nth-child(3)',
    storyCopy: '.story__copy',
    storyTitle: '#story-title',
    storyFigure: '.story__figure',
    galleryRoom: '.gallery__item--room',
    galleryPastry: '.gallery__item--pastry',
    galleryBiscuit: '.gallery__item--biscuit',
    galleryMatcha: '.gallery__item--matcha',
    galleryEspresso: '.gallery__item--espresso',
    visitHeading: '.visit__heading',
    visitDetails: '.visit__details',
    visitMap: '.visit__map-wrap',
    footerTop: '.footer__top',
    footerBottom: '.footer__bottom',
  })) {
    boxes[key] = rect(selector)
  }

  return {
    viewport: { width, height },
    document: {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
      horizontalOverflowPx: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    },
    hero: {
      section: rect('.hero'),
      title: rect('.hero__title'),
      image: rect('.hero__image'),
      titleFontSize: getComputedStyle(document.querySelector('.hero__title')).fontSize,
      titleColor: getComputedStyle(document.querySelector('.hero__title-accent')).color,
    },
    header: rect('.site-header'),
    navToggleVisible: getComputedStyle(document.querySelector('.nav-toggle')).display !== 'none',
    desktopNavVisible: getComputedStyle(document.querySelector('.site-nav')).display !== 'none',
    sections,
    boxes,
    overflowingElements: overflowing.slice(0, 30),
    smallTapTargets: smallTargets.slice(0, 30),
    brokenImages,
    missingAnchors,
    headings,
    fontStatus,
    placeholderMentions: (document.body.innerText.match(/placeholder|fictional|demo/gi) ?? []).length,
    linkCount: document.querySelectorAll('a[href]').length,
  }
}

for (const viewport of VIEWPORTS) {
  const { context, page, consoleMessages } = await openPage(viewport)
  const probe = await page.evaluate(domProbe)
  diagnostics.viewports[viewport.name] = probe
  diagnostics.console[viewport.name] = consoleMessages

  await page.screenshot({ path: path.join(SHOT_DIR, `${viewport.name}.png`) })
  if (viewport.name === 'mobile-390x844') {
    await page.screenshot({
      path: path.join(SHOT_DIR, 'mobile-full-page.png'),
      fullPage: true,
    })
  }
  if (viewport.name === 'desktop-1440x1000') {
    await page.screenshot({
      path: path.join(SHOT_DIR, 'desktop-full-page.png'),
      fullPage: true,
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    diagnostics.interactions.reducedMotion = await page.evaluate(() => ({
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      buttonTransition: getComputedStyle(document.querySelector('.btn')).transitionDuration,
    }))
    await page.emulateMedia({ reducedMotion: 'no-preference' })

    const linkAudit = await page.evaluate(() =>
      [...document.querySelectorAll('a[href]')].map((a) => ({
        href: a.getAttribute('href'),
        text: (a.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40),
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
        internalAnchorExists: a.getAttribute('href')?.startsWith('#')
          ? Boolean(document.querySelector(a.getAttribute('href')))
          : null,
      })),
    )
    diagnostics.interactions.linkAudit = linkAudit

    // Disable smooth scrolling during the audit so the result is deterministic;
    // smooth-scroll behaviour itself is verified separately via reduced motion.
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto'
    })
    const anchorResults = []
    for (const href of ['#menu', '#full-menu', '#story', '#gallery', '#visit', '#top']) {
      await page.evaluate((h) => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        document.querySelector(`a[href="${h}"]`)?.click()
      }, href)
      await page.waitForTimeout(120)
      anchorResults.push(
        await page.evaluate((h) => {
          const target = document.querySelector(h)
          const top = target ? Math.round(target.getBoundingClientRect().top) : null
          return { href: h, hash: location.hash, top, scrollY: Math.round(window.scrollY) }
        }, href),
      )
    }

    const ctaResults = []
    for (const selector of [
      '.hero__actions .btn--primary',
      '.hero__actions .text-link',
      '.site-header__cta',
    ]) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await page.locator(selector).click()
      await page.waitForTimeout(120)
      ctaResults.push(
        await page.evaluate((s) => ({ selector: s, hash: location.hash, text: document.querySelector(s)?.textContent?.trim() }), selector),
      )
    }
    diagnostics.interactions.anchorClicks = anchorResults
    diagnostics.interactions.ctaClicks = ctaResults
  }

  if (viewport.name === 'mobile-390x844') {
    const toggle = page.locator('.nav-toggle')
    await toggle.click()
    await page.waitForTimeout(200)
    const opened = await page.evaluate(() => ({
      expanded: document.querySelector('.nav-toggle')?.getAttribute('aria-expanded'),
      hidden: document.querySelector('#mobile-navigation')?.hasAttribute('hidden'),
      bodyOverflow: document.body.style.overflow,
      focused: document.activeElement?.textContent?.trim().slice(0, 30),
      links: document.querySelectorAll('#mobile-navigation a[href]').length,
    }))
    await page.keyboard.press('Escape')
    const closed = await page.evaluate(() => ({
      expanded: document.querySelector('.nav-toggle')?.getAttribute('aria-expanded'),
      hidden: document.querySelector('#mobile-navigation')?.hasAttribute('hidden'),
      bodyOverflow: document.body.style.overflow,
      focused: document.activeElement?.getAttribute('aria-label'),
    }))
    diagnostics.interactions.mobileNav = { opened, closed }

    await toggle.click()
    await page.locator('#mobile-navigation a[href="#story"]').click()
    await page.waitForTimeout(1200)
    diagnostics.interactions.mobileNavLink = await page.evaluate(() => ({
      hash: location.hash,
      hidden: document.querySelector('#mobile-navigation')?.hasAttribute('hidden'),
      scrollY: Math.round(window.scrollY),
    }))

    await page.goto(BASE_URL, { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    diagnostics.interactions.keyboard = await page.evaluate(() => ({
      firstFocused: document.activeElement?.className || document.activeElement?.tagName,
      skipLinkTransform: getComputedStyle(document.querySelector('.skip-link')).transform,
    }))
  }

  await context.close()
}

await writeFile(DIAGNOSTICS_PATH, JSON.stringify(diagnostics, null, 2))
console.log(
  JSON.stringify(
    {
      screenshots: VIEWPORTS.map((v) => `${v.name}.png`).concat([
        'mobile-full-page.png',
        'desktop-full-page.png',
      ]),
      overflow: Object.fromEntries(
        Object.entries(diagnostics.viewports).map(([k, v]) => [k, v.document.horizontalOverflowPx]),
      ),
      brokenImages: Object.fromEntries(
        Object.entries(diagnostics.viewports).map(([k, v]) => [k, v.brokenImages.length]),
      ),
      consoleErrors: Object.fromEntries(
        Object.entries(diagnostics.console).map(([k, v]) => [k, v.length]),
      ),
    },
    null,
    2,
  ),
)
await browser.close()
