import type { MetadataRoute } from 'next'
import { projects } from '@/content/profile'
import { siteUrl } from '@/lib/site-url'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()
  return [
    { url: `${base}/`, priority: 1 },
    ...projects.map(p => ({ url: `${base}/projects/${p.slug}`, priority: 0.8 })),
    { url: `${base}/resume`, priority: 0.6 },
  ]
}
