// Prints /resume to public/argee-bantang-resume.pdf so the PDF always matches the site.
// Usage: start the site (npm run build && npm start), then: npm run resume:pdf
// Env: BASE_URL (default http://localhost:3000), PW_CHANNEL (e.g. msedge/chrome to use an installed browser)
const path = require('node:path')
const { chromium } = require('@playwright/test')

const BASE = process.env.BASE_URL || 'http://localhost:3000'
const OUT = process.env.RESUME_OUT || path.join(__dirname, '..', 'public', 'argee-bantang-resume.pdf')

;(async () => {
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {})
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print', colorScheme: 'light' })
  await page.goto(`${BASE}/resume`, { waitUntil: 'networkidle' })
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '14mm', right: '14mm' } })
  await browser.close()
  console.log('wrote', OUT)
})().catch(err => { console.error(err); process.exit(1) })
