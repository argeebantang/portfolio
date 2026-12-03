/**
 * Absolute site URL for metadata, sitemap and Open Graph.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://argeebantang.dev).
 * On Vercel the production domain is picked up automatically.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel}`
  return 'http://localhost:3000'
}
