import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { projects, site } from '../src/content/profile'

const pages = ['/', ...projects.map(p => `/projects/${p.slug}`), '/resume']

/** The phone number: on the résumé only (owner, 2026-12-10), never on the other pages. */
const phone = /0905\s?047\s?1326/

/** Things that must never appear on the public site. */
const forbidden = [
  /tandang sora/i, // street-level address
  /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/, // IP addresses
  /rds\.amazonaws\.com/i,
  /dkr\.ecr\./i,
  /\b\d{12}\b/, // AWS account IDs
  /\.pem\b/i,
  /password123/i,
  // Employer products (Engagia, BoxTrakker) may be named; their internals may not.
  /tradynamics\.com|boxtrakker\.com/i, // employer hostnames
  /GBPI|Benby|Bevi\b|Rubian|NetSuite/i, // employer clients and their systems
  /annessa17|Migs-Engagia/i, // private repositories
  /x-api-key/i,
  /Darryl|Sabangan/i, // name hardcoded in a project UI; masked in screenshots
]

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  return errors
}

/** Force every visible lazy image to load and wait until each has loaded or failed. */
async function loadVisibleImages(page: Page) {
  await page.$$eval('img', imgs => Promise.all(imgs
    .filter(i => i.getClientRects().length > 0)
    .map(i => {
      if (i.complete && i.naturalWidth > 0) return null
      i.loading = 'eager'
      return new Promise(resolve => {
        i.addEventListener('load', resolve, { once: true })
        i.addEventListener('error', resolve, { once: true })
      })
    })))
}

for (const path of pages) {
  test.describe(path, () => {
    test('loads without console errors, broken images or horizontal overflow', async ({ page }) => {
      const errors = collectErrors(page)
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await loadVisibleImages(page)

      const broken = await page.$$eval('img', imgs => imgs
        .filter(i => i.getClientRects().length > 0) // visible ones only; some are hidden per breakpoint
        .filter(i => !i.complete || i.naturalWidth === 0)
        .map(i => i.getAttribute('src')))
      expect(broken, 'broken images').toEqual([])

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0)

      expect(errors, 'console errors').toEqual([])
    })

    test('has a title, description, one h1 and alt text on every image', async ({ page }) => {
      await page.goto(path)
      await expect(page).toHaveTitle(/Argee Bantang/)
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/)
      await expect(page.locator('h1')).toHaveCount(1)
      const missingAlt = await page.$$eval('img', imgs => imgs.filter(i => !i.getAttribute('alt')).length)
      expect(missingAlt).toBe(0)
    })

    test('has no serious accessibility violations (axe, WCAG 2.1 AA)', async ({ page }) => {
      await page.goto(path)
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
      const serious = results.violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(', ')}`)).toEqual([])
    })

    test('exposes no confidential or personal details', async ({ page }) => {
      await page.goto(path)
      const html = await page.content()
      for (const pattern of forbidden) expect(html, String(pattern)).not.toMatch(pattern)
      if (path !== '/resume') expect(html, 'phone number outside the résumé').not.toMatch(phone)
    })
  })
}

test('every internal link and anchor resolves', async ({ page, request }) => {
  const seen = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    const hrefs = await page.$$eval('a[href]', as => as.map(a => a.getAttribute('href')!))
    for (const href of hrefs) {
      if (/^(https?:|mailto:)/.test(href) || seen.has(href)) continue
      seen.add(href)
      const [pathname, hash] = href.split('#')
      const target = pathname || path
      const res = await request.get(target)
      expect(res.status(), `${href} (from ${path})`).toBe(200)
      if (hash) {
        await page.goto(target)
        await expect(page.locator(`[id="${hash}"]`), `#${hash} on ${target}`).toHaveCount(1)
        await page.goto(path)
      }
    }
  }
  expect(seen.size).toBeGreaterThan(5)
})

test('résumé PDF is downloadable', async ({ request }) => {
  const res = await request.get(site.resumePath)
  expect(res.status()).toBe(200)
  expect(res.headers()['content-type']).toContain('pdf')
})

test('main navigation reaches each section', async ({ page, isMobile }) => {
  await page.goto('/')
  for (const id of ['about', 'skills', 'experience', 'projects', 'contact']) {
    if (isMobile) await page.getByText('Menu', { exact: true }).click()
    const nav = page.getByRole('navigation', { name: isMobile ? 'Main (mobile)' : 'Main' })
    await nav.getByRole('link', { name: new RegExp(`^${id}$`, 'i') }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('mobile menu closes after choosing a section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only')
  await page.goto('/')
  await page.getByText('Menu', { exact: true }).click()
  await page.getByRole('navigation', { name: 'Main (mobile)' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page.getByRole('navigation', { name: 'Main (mobile)' })).toBeHidden()
})

test('external project links are live', async ({ request }) => {
  test.skip(!!process.env.SKIP_EXTERNAL, 'external checks disabled')
  const external = [...projects.flatMap(p => p.links.map(l => l.href))]
  for (const url of external) {
    const res = await request.get(url, { maxRedirects: 5 })
    expect(res.status(), url).toBe(200)
  }
})

test('unknown routes return 404', async ({ request }) => {
  expect((await request.get('/projects/does-not-exist')).status()).toBe(404)
})
