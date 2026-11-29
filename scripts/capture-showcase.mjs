/**
 * Capture individual SOLACE sections for the GitHub README showcase.
 *
 * Uses the locally installed Chrome through playwright-core, like the QA
 * scripts. Every image is scrolled into view, awaited and explicitly decoded
 * before capture so no screenshot depends on lazy-load timing.
 *
 *   npm run preview -- --port 4174
 *   QA_URL=http://127.0.0.1:4174 node scripts/capture-showcase.mjs
 *
 * Writes PNG source captures and a manifest to
 * artifacts/screenshots/showcase-source/. Run scripts/optimize-showcase.py
 * afterwards to produce the final WebP files in docs/screenshots/showcase/.
 */
import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const BASE_URL = process.env.QA_URL ?? 'http://127.0.0.1:4174'
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const ROOT = path.resolve(import.meta.dirname, '..')
const SHOT_DIR = path.resolve(ROOT, 'artifacts/screenshots/showcase-source')

const DESKTOP = { width: 1440, height: 1000 }
const MOBILE = { width: 390, height: 844 }

const CAPTURES = [
  {
    name: 'hero-desktop',
    viewport: 'desktop',
    mode: 'viewport',
    heading: '#hero-title',
    note: 'Fixed navigation and complete 1440x1000 first screen.',
  },
  {
    name: 'featured-menu',
    viewport: 'desktop',
    mode: 'element',
    selector: '#menu',
    heading: '#menu-title',
    note: 'Complete featured-menu section, including its asymmetric pair composition.',
  },
  {
    name: 'full-menu',
    viewport: 'desktop',
    mode: 'element',
    selector: '#full-menu',
    heading: '#full-menu-title',
    note: 'Complete full-menu section with sticky introduction and three price columns.',
  },
  {
    name: 'story',
    viewport: 'desktop',
    mode: 'element',
    selector: '#story',
    heading: '#story-title',
    note: 'Complete story section with square photographic crop.',
  },
  {
    name: 'gallery',
    viewport: 'desktop',
    mode: 'element',
    selector: '#gallery',
    heading: '#gallery-title',
    note: 'Complete five-frame editorial gallery.',
  },
  {
    name: 'visit',
    viewport: 'desktop',
    mode: 'element',
    selector: '#visit',
    heading: '#visit-title',
    note: 'Complete visit section with labelled placeholders and decorative map.',
  },
  {
    name: 'hero-mobile',
    viewport: 'mobile',
    mode: 'viewport',
    heading: '#hero-title',
    note: 'Real 390x844 responsive first screen, including mobile navigation.',
  },
  {
    name: 'menu-mobile',
    viewport: 'mobile',
    mode: 'element',
    selector: '#menu',
    heading: '#menu-title',
    note: 'Complete single-column featured-menu sequence at 390px.',
  },
  {
    name: 'gallery-mobile',
    viewport: 'mobile',
    mode: 'element',
    selector: '#gallery',
    heading: '#gallery-title',
    note: 'Complete staggered mobile gallery at 390px.',
  },
]

const manifest = {
  baseUrl: BASE_URL,
  capturedAt: new Date().toISOString(),
  method: 'Playwright locator/viewport screenshot after document.fonts.ready, sequential lazy-image loading, img.decode() and two animation frames',
  viewports: { desktop: DESKTOP, mobile: MOBILE },
  captures: [],
  consoleMessages: [],
  networkFailures: [],
}

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

await mkdir(SHOT_DIR, { recursive: true })

async function settleFrame(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  )
}

async function preparePage(page, viewport) {
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      manifest.consoleMessages.push({ level: message.type(), text: message.text() })
    }
  })
  page.on('pageerror', (error) => {
    manifest.consoleMessages.push({ level: 'pageerror', text: String(error) })
  })
  page.on('requestfailed', (request) => {
    manifest.networkFailures.push({
      url: request.url(),
      failure: request.failure()?.errorText ?? 'unknown',
    })
  })

  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  // Match the hardened QA logic: request every lazy image, then wait for both
  // `complete` and explicit decode before any screenshot is taken.
  await page.evaluate(async () => {
    const step = Math.max(360, Math.round(window.innerHeight * 0.6))
    const total = document.documentElement.scrollHeight
    for (let y = 0; y <= total; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 70))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForFunction(
    () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
    null,
    { timeout: 20000 },
  )
  const decodeResults = await page.evaluate(async () => {
    const results = []
    for (let index = 0; index < document.images.length; index += 1) {
      try {
        await document.images[index].decode()
        results.push({ index, ok: true })
      } catch (error) {
        results.push({ index, ok: false, error: String(error) })
      }
    }
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    )
    return results
  })
  await page.waitForTimeout(250)

  if (decodeResults.some((result) => !result.ok)) {
    throw new Error(`Image decode failed in ${viewport} showcase capture`)
  }
  return decodeResults
}

async function captureOne(page, capture, decodeResults) {
  const heading = (await page.locator(capture.heading).innerText()).trim()
  const expected = manifest.viewports[capture.viewport]

  if (capture.mode === 'viewport') {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await settleFrame(page)
  } else {
    const locator = page.locator(capture.selector)
    await locator.scrollIntoViewIfNeeded()
    await settleFrame(page)
    const box = await locator.boundingBox()
    if (!box || box.width < expected.width - 2 || box.height < 300) {
      throw new Error(`Unexpected bounds for ${capture.name}: ${JSON.stringify(box)}`)
    }
  }

  const filePath = path.join(SHOT_DIR, `${capture.name}.png`)
  if (capture.mode === 'element') {
    await page.locator(capture.selector).screenshot({
      path: filePath,
      animations: 'disabled',
      caret: 'hide',
    })
  } else {
    await page.screenshot({
      path: filePath,
      fullPage: false,
      animations: 'disabled',
      caret: 'hide',
    })
  }

  const geometry = await page.evaluate(
    ({ captureMode, selector }) => {
      const rect = (element) => {
        const r = element.getBoundingClientRect()
        return {
          x: Math.round(r.x),
          y: Math.round(r.y),
          width: Math.round(r.width),
          height: Math.round(r.height),
        }
      }
      const element = captureMode === 'element' ? document.querySelector(selector) : null
      return {
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        scrollY: Math.round(window.scrollY),
        documentWidth: document.documentElement.scrollWidth,
        documentHeight: document.documentElement.scrollHeight,
        element: element ? rect(element) : null,
      }
    },
    { captureMode: capture.mode, selector: capture.selector ?? null },
  )

  manifest.captures.push({
    name: capture.name,
    viewport: capture.viewport,
    expectedWidth: expected.width,
    expectedHeight: capture.mode === 'viewport' ? expected.height : null,
    mode: capture.mode,
    selector: capture.selector ?? null,
    heading,
    note: capture.note,
    source: path.relative(ROOT, filePath).replaceAll('\\', '/'),
    decodedImages: decodeResults.length,
    geometry,
  })
  console.log(`${capture.name}: "${heading}" (${capture.mode})`)
}

for (const viewportName of ['desktop', 'mobile']) {
  const viewport = manifest.viewports[viewportName]
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
  })
  const page = await context.newPage()
  const decodeResults = await preparePage(page, viewportName)

  // The hero captures intentionally include the fixed header. For section
  // captures it is hidden so it cannot paint over the section's top edge.
  for (const capture of CAPTURES.filter((item) => item.viewport === viewportName)) {
    if (capture.name.endsWith('-desktop') || capture.name.endsWith('-mobile')) {
      await captureOne(page, capture, decodeResults)
      await page.addStyleTag({
        content: '.site-header { visibility: hidden !important; }',
      })
      await settleFrame(page)
    } else {
      await captureOne(page, capture, decodeResults)
    }
  }
  await context.close()
}

await browser.close()

if (manifest.consoleMessages.length || manifest.networkFailures.length) {
  console.warn('Capture completed with console/network messages; see manifest.')
}
await writeFile(
  path.join(SHOT_DIR, 'manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
)
console.log(`Manifest: ${path.relative(ROOT, path.join(SHOT_DIR, 'manifest.json'))}`)
