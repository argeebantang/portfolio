import Link from 'next/link'
import { site } from '@/content/profile'
import { CloseOnNavigate } from './close-on-navigate'
import { Icon } from './icons'

export const navItems = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border border-ink-line bg-ink/80 pl-3 pr-2 text-ink-fg shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 rounded-full pr-2">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-accent font-mono text-xs font-bold text-ink">AB</span>
          <span className="text-sm font-semibold tracking-tight">{site.name}</span>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-ink-line px-2 py-0.5 text-[11px] text-ink-muted lg:inline-flex">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {navItems.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-full px-3 py-1.5 text-ink-muted transition-colors hover:bg-white/[0.06] hover:text-ink-fg">{item.label}</Link>
              </li>
            ))}
            <li className="ml-1">
              <a href={site.resumePath} download className="inline-flex items-center gap-1.5 rounded-full bg-ink-fg px-4 py-1.5 font-medium text-ink transition-opacity hover:opacity-90">
                Résumé <Icon name="download" className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile menu: native <details>, works without JavaScript. */}
        <CloseOnNavigate className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-ink-line px-4 py-1.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav aria-label="Main (mobile)" className="absolute right-0 mt-3 w-56 rounded-2xl border border-ink-line bg-ink-2 p-2 text-ink-fg shadow-2xl">
            <ul className="text-sm">
              {navItems.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-3 py-2.5 hover:bg-white/[0.06]">{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={site.resumePath} className="mt-1 flex items-center justify-between rounded-xl bg-accent px-3 py-2.5 font-semibold text-ink" download>
                  Download résumé <Icon name="download" className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </nav>
        </CloseOnNavigate>
      </div>
    </header>
  )
}
