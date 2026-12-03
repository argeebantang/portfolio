import { defineConfig, devices } from '@playwright/test'

/**
 * QA suite. By default it builds and serves the site itself.
 * Set BASE_URL to test an already-running or deployed site instead.
 * Set PW_CHANNEL=msedge (or chrome) to use an installed browser rather than Playwright's Chromium.
 */
const baseURL = process.env.BASE_URL || 'http://localhost:3000'
const channel = process.env.PW_CHANNEL

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL, ...(channel ? { channel } : {}) },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...(channel ? { channel } : {}) } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npm run build && npm start', url: baseURL, reuseExistingServer: true, timeout: 180_000 },
})
