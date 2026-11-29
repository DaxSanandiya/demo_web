/**
 * Visual asset audit for SOLACE.
 *
 * Opens the page in Chrome, scrolls through every image sequentially, waits for
 * network completion AND decoding, records geometry/visibility evidence, and
 * captures screenshots after all images are ready. Two full-page desktop shots
 * are written: one using the old "complete" check only, and one after decode(),
 * so screenshot-timing artifacts can be distinguished from real render defects.
 *
 *   QA_URL=http://127.0.0.1:4174 node scripts/asset-audit.mjs
 *
 * Output: artifacts/screenshots/final-audit/ and artifacts/asset-audit.json
 */
import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const BASE_URL = process.env.QA_URL ?? 'http://127.0.0.1:4173'
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const ROOT = path.resolve(import.meta.dirname, '..')
const SHOT_DIR = path.resolve(ROOT, 'artifacts/screenshots/final-audit')
const AUDIT_PATH = path.join(ROOT, 'artifacts/asset-audit.json')

const audit = {
  baseUrl: BASE_URL,
  capturedAt: new Date().toISOString(),
  viewports: {},
  screenshots: [],
}

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

await mkdir(SHOT_DIR, { recursive: true })

async function scrollThrough(page, settleMs = 70) {
  await page.evaluate(async (delay) => {
    const step = Math.max(360, Math.round(window.innerHeight * 0.6))
    const total = document.documentElement.scrollHeight
    for (let y = 0; y <= total; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, settleMs)
}

async function waitForAllImagesComplete(page) {
  await page.waitForFunction(
    () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
    null,
    { timeout: 20000 },
  )
}

async function decodeEveryImage(page) {
  return page.evaluate(async () => {
    const results = []
    for (let i = 0; i < document.images.length; i += 1) {
      const img = document.images[i]
      try {
        await img.decode()
        results.push({ index: i, ok: true, error: null })
      } catch (error) {
        results.push({ index: i, ok: false, error: String(error) })
      }
    }
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    )
    return results
  })
}

async function settleFrame(page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  )
}

function domAudit() {
  const rect = (r) => ({
    x: Math.round(r.x),
    y: Math.round(r.y + window.scrollY),
    w: Math.round(r.width),
    h: Math.round(r.height),
    right: Math.round(r.right),
    bottom: Math.round(r.bottom + window.scrollY),
  })

  const images = [...document.images].map((img, index) => {
    const style = getComputedStyle(img)
    const section = img.closest('section')
    const frame = img.closest(
      '.hero__frame, .menu-item__media, .story__frame, .gallery__frame',
    )
    const frameStyle = frame ? getComputedStyle(frame) : null
    return {
      index,
      section: section?.id || section?.className || 'unknown',
      alt: img.alt,
      sourceAttribute: img.getAttribute('src'),
      currentSource: img.currentSrc,
      srcSet: img.getAttribute('srcset'),
      loading: img.loading,
      decoding: img.decoding,
      fetchPriority: img.fetchPriority ?? null,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      rendered: rect(img.getBoundingClientRect()),
      visibility: {
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        objectFit: style.objectFit,
        objectPosition: style.objectPosition,
      },
      frame: frame
        ? {
            className: frame.className,
            backgroundImage: frameStyle.backgroundImage,
            backgroundColor: frameStyle.backgroundColor,
            rendered: rect(frame.getBoundingClientRect()),
          }
        : null,
      assetPresent: img.complete && img.naturalWidth > 0,
    }
  })

  const backgroundStyles = [
    { target: 'body', backgroundImage: getComputedStyle(document.body).backgroundImage },
    {
      target: 'body::after',
      backgroundImage: getComputedStyle(document.body, '::after').backgroundImage,
      opacity: getComputedStyle(document.body, '::after').opacity,
    },
    ...[...document.querySelectorAll('.hero__frame, .menu-item__media, .story__frame, .gallery__frame')].map(
      (el) => ({
        target: `${el.tagName.toLowerCase()}.${el.className}`,
        backgroundImage: getComputedStyle(el).backgroundImage,
        backgroundColor: getComputedStyle(el).backgroundColor,
      }),
    ),
  ]

  const sections = [...document.querySelectorAll('section, footer')].map((section) => ({
    id: section.id || section.className.split(' ')[0],
    ...rect(section.getBoundingClientRect()),
  }))

  return {
    document: {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
    },
    images,
    backgroundStyles,
    sections,
  }
}

async function captureScreenshots(page, viewports) {
  const shots = []
  const shot = async (name, options) => {
    const file = path.join(SHOT_DIR, name)
    await page.screenshot({ path: file, ...options })
    shots.push(name)
  }

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  // Mimic the previous QA capture: scroll everywhere, wait only for complete.
  await scrollThrough(page)
  await waitForAllImagesComplete(page)
  await settleFrame(page)
  await shot('desktop-full-page-natural-complete.png', { fullPage: true })

  // Force decode of every asset, then capture the same full page again.
  const desktopDecode = await decodeEveryImage(page)
  await settleFrame(page)
  await shot('desktop-full-page.png', { fullPage: true })

  const sectionShots = [
    ['desktop-hero.png', '#home'],
    ['desktop-featured-menu.png', '#menu'],
    ['desktop-full-menu.png', '#full-menu'],
    ['desktop-story.png', '#story'],
    ['desktop-gallery.png', '#gallery'],
    ['desktop-visit.png', '#visit'],
  ]
  for (const [name, selector] of sectionShots) {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await decodeEveryImage(page)
    await settleFrame(page)
    const file = path.join(SHOT_DIR, name)
    await page.locator(selector).screenshot({ path: file })
    shots.push(name)
  }

  const desktopAudit = await page.evaluate(domAudit)
  desktopAudit.decodeResults = desktopDecode
  audit.viewports['desktop-1440x1000'] = desktopAudit

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await scrollThrough(page)
  await waitForAllImagesComplete(page)
  const mobileDecode = await decodeEveryImage(page)
  await settleFrame(page)

  for (const [name, selector] of [
    ['mobile-hero.png', '#home'],
    ['mobile-gallery.png', '#gallery'],
  ]) {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await decodeEveryImage(page)
    await settleFrame(page)
    const file = path.join(SHOT_DIR, name)
    await page.locator(selector).screenshot({ path: file })
    shots.push(name)
  }

  const mobileAudit = await page.evaluate(domAudit)
  mobileAudit.decodeResults = mobileDecode
  audit.viewports['mobile-390x844'] = mobileAudit
  return shots
}

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: 'no-preference',
})
const page = await context.newPage()
const imageResponses = []
const failures = []
const consoleMessages = []
page.on('response', (response) => {
  if (/\.(webp|png|jpe?g|gif|svg)(\?|$)/i.test(response.url())) {
    imageResponses.push({
      url: response.url(),
      status: response.status(),
      contentType: response.headers()['content-type'] ?? null,
    })
  }
})
page.on('requestfailed', (request) => {
  failures.push({ url: request.url(), failure: request.failure()?.errorText ?? 'unknown' })
})
page.on('console', (message) => {
  if (['error', 'warning'].includes(message.type())) {
    consoleMessages.push({ level: message.type(), text: message.text() })
  }
})
page.on('pageerror', (error) => consoleMessages.push({ level: 'pageerror', text: String(error) }))

audit.screenshots = await captureScreenshots(page)
audit.network = { imageResponses, failures, consoleMessages }
await context.close()
await browser.close()

await writeFile(AUDIT_PATH, JSON.stringify(audit, null, 2))
console.log(
  JSON.stringify(
    {
      screenshots: audit.screenshots,
      desktopImages: audit.viewports['desktop-1440x1000'].images.length,
      decodeFailures: audit.viewports['desktop-1440x1000'].decodeResults.filter((r) => !r.ok),
      imageResponses: imageResponses.length,
      failedRequests: failures.length,
      consoleMessages: consoleMessages.length,
    },
    null,
    2,
  ),
)
