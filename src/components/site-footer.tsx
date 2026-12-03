import { site } from '@/content/profile'
import { Container } from './ui'

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-ink-line bg-ink text-ink-muted">
      <Container className="flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name} · {site.location}</p>
        <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS · tested with Playwright</p>
      </Container>
    </footer>
  )
}
