import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon, type IconName } from './icons'

/* ---------- Layout ---------- */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

/** Numbered section: "01 — About" eyebrow, large title, optional intro. */
export function Section({ id, index, eyebrow, title, intro, children, tone = 'light', wide = false }: {
  id: string; index: string; eyebrow: string; title: ReactNode; intro?: ReactNode; children: ReactNode; tone?: 'light' | 'dark'; wide?: boolean
}) {
  const dark = tone === 'dark'
  return (
    <section id={id} aria-labelledby={`${id}-title`}
      className={`relative py-24 sm:py-32 ${dark ? 'overflow-hidden bg-ink text-ink-fg' : ''}`}>
      {dark && <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />}
      <Container className="relative">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[11rem_1fr]">
          <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] lg:pt-4 ${dark ? 'text-ink-muted' : 'text-muted'}`}>
            <span className={dark ? 'text-accent' : 'text-accent-text'}>{index}</span>
            <span aria-hidden className={`h-px w-6 ${dark ? 'bg-ink-line' : 'bg-line'}`} />
            {eyebrow}
          </p>
          <div>
            <h2 id={`${id}-title`} className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {title}
            </h2>
            {intro && <p className={`mt-5 max-w-2xl text-pretty text-lg ${dark ? 'text-ink-muted' : 'text-muted'}`}>{intro}</p>}
          </div>
        </div>
        <div className={`mt-14 ${wide ? '' : 'lg:ml-[calc(11rem+3rem)]'}`}>{children}</div>
      </Container>
    </section>
  )
}

/** Serif italic emphasis. On dark bands pass tone="dark" for the brighter accent. */
export function Em({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return <em className={`font-serif font-normal italic tracking-normal ${tone === 'dark' ? 'text-accent' : 'text-accent-text'}`}>{children}</em>
}

/* ---------- Tags & buttons ---------- */

export function TagList({ items, label, tone = 'light' }: { items: string[]; label: string; tone?: 'light' | 'dark' }) {
  const cls = tone === 'dark'
    ? 'border-ink-line bg-white/[0.04] text-ink-muted'
    : 'border-line bg-surface text-muted'
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map(i => <li key={i} className={`rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none ${cls}`}>{i}</li>)}
    </ul>
  )
}

const base = 'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200'
const variants = {
  accent: `${base} bg-accent font-semibold text-ink shadow-[0_8px_24px_-8px_var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_var(--accent)]`,
  primary: `${base} bg-fg text-bg hover:-translate-y-0.5`,
  secondary: `${base} border border-line bg-surface text-fg hover:border-fg`,
  ghostDark: `${base} border border-ink-line bg-white/[0.04] text-ink-fg hover:border-white/30 hover:bg-white/[0.08]`,
}

export function ButtonLink({ href, children, variant = 'primary', download, external, icon }: {
  href: string; children: ReactNode; variant?: keyof typeof variants; download?: boolean; external?: boolean; icon?: IconName
}) {
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  )
  if (external || download || href.startsWith('mailto:')) {
    return (
      <a href={href} className={variants[variant]} download={download || undefined}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return <Link href={href} className={variants[variant]}>{content}</Link>
}

/** Inline markdown-lite: `code` spans only. Keeps content strings plain. */
/** Highlighted caveat, e.g. under a project's demo button. For dark sections. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 flex max-w-2xl gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm leading-relaxed text-pretty text-amber-100">
      <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
      <span>{children}</span>
    </p>
  )
}

export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return <>{parts.map((p, i) => (p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p))}</>
}

/* ---------- Device frames ---------- */

type Shot = { src: string; alt: string; width: number; height: number }

export function BrowserFrame({ shot, label, sizes, priority, className = '' }: { shot: Shot; label: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink-line bg-ink-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-ink-line px-4 py-2.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[11px] text-ink-muted">{label}</span>
      </div>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} priority={priority} className="block w-full" />
    </div>
  )
}

export function PhoneFrame({ shot, sizes, className = '' }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <div className={`rounded-[2.2rem] border border-ink-line bg-ink-3 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}>
      <div className="relative overflow-hidden rounded-[1.7rem]">
        <span aria-hidden className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black/80" />
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} className="block w-full" />
      </div>
    </div>
  )
}
