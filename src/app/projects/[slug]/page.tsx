import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, projects } from '@/content/profile'
import { BrowserFrame, ButtonLink, Container, Notice, PhoneFrame, Rich, TagList } from '@/components/ui'
import { Icon } from '@/components/icons'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return {
    title: `${project.name} case study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} — case study`, description: project.tagline, images: [project.shots[0].src] },
  }
}

const toc = [
  ['overview', 'Overview'],
  ['problem', 'The problem'],
  ['challenges', 'Challenges'],
  ['architecture', 'Architecture'],
  ['screens', 'Screens'],
  ['contributions', 'My contributions'],
  ['decisions', 'Decisions'],
  ['results', 'Results'],
  ['limits', 'Honest gaps'],
] as const

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-28 border-t border-line py-14 first:border-t-0 first:pt-0">
      <p className="font-mono text-xs text-accent-text">{String(n).padStart(2, '0')}</p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="mt-7">{children}</div>
    </section>
  )
}

export default async function CaseStudy({ params }: Params) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const portrait = p.shots[0].height > p.shots[0].width
  const next = projects[(projects.findIndex(x => x.slug === p.slug) + 1) % projects.length]

  return (
    <article>
      {/* Header band */}
      <header className="relative overflow-hidden bg-ink pb-0 text-ink-fg">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div aria-hidden className="glow absolute -left-32 -top-32 h-[32rem] w-[32rem]" />
        <Container className="relative pt-32 sm:pt-36">
          <nav aria-label="Breadcrumb">
            <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink-fg">
              <Icon name="arrowLeft" className="h-4 w-4" /> All projects
            </Link>
          </nav>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
            <span className="text-accent">Case study</span> · {p.kind} · {p.period}
          </p>
          <h1 className="mt-4 text-balance text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">{p.name}</h1>
          <p className="mt-5 max-w-2xl text-pretty text-xl text-ink-muted">{p.tagline}</p>
          <div className="mt-8 max-w-3xl"><TagList items={p.stack} label="Technologies" tone="dark" /></div>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.map(l => <ButtonLink key={l.href} href={l.href} variant="accent" external icon="arrowUpRight">{l.label}</ButtonLink>)}
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-ink-line px-4 py-2.5 text-sm text-ink-muted">
              <Icon name="lock" className="h-4 w-4" /> Private repositories, code available to walk through on request
            </span>
          </div>
          {p.links.map(l => l.note && <Notice key={l.href}>{l.note}</Notice>)}

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line lg:grid-cols-4">
            {p.facts.map(f => (
              <div key={f.label} className="bg-ink-2 p-5">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight sm:text-4xl">{f.value}</span>
                  <span className="mt-1.5 block text-xs leading-snug text-ink-muted sm:text-sm">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative mt-14 translate-y-px">
            {portrait ? (
              <div className="mx-auto flex max-w-xl items-end justify-center gap-5 sm:gap-8">
                <PhoneFrame shot={p.shots[0]} sizes="(min-width: 640px) 16rem, 45vw" className="w-1/2 rounded-b-none border-b-0 pb-0" />
                <PhoneFrame shot={p.shots[1]} sizes="(min-width: 640px) 16rem, 45vw" className="w-1/2 rounded-b-none border-b-0 pb-0" />
              </div>
            ) : (
              <BrowserFrame shot={p.shots[0]} label={`${p.name} · ${p.shots[0].caption.split('.')[0]}`} sizes="(min-width: 1152px) 70rem, 100vw" priority
                className="rounded-b-none border-b-0" />
            )}
          </div>
        </Container>
      </header>

      {/* Body */}
      <Container className="py-20 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[13rem_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line text-sm">
                {toc.map(([id, label], i) => (
                  <li key={id}>
                    <a href={`#${id}`} className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-muted transition-colors hover:border-accent hover:text-fg">
                      <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, '0')}</span>{label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 max-w-3xl">
            <Block id="overview" n={1} title="Overview">
              <p className="text-pretty text-xl leading-relaxed">{p.overview}</p>
            </Block>

            <Block id="problem" n={2} title="The problem">
              <blockquote className="border-l-2 border-accent pl-6 text-pretty text-lg leading-relaxed text-muted">{p.problem}</blockquote>
            </Block>

            <Block id="challenges" n={3} title="Technical challenges">
              <ol className="grid gap-4 sm:grid-cols-2">
                {p.challenges.map((c, i) => (
                  <li key={c.slice(0, 32)} className="rounded-2xl border border-line bg-surface p-5">
                    <span className="font-serif text-3xl italic text-accent-text">{i + 1}</span>
                    <p className="mt-2 text-pretty">{c}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="architecture" n={4} title="Architecture">
              <p className="text-pretty text-lg leading-relaxed">{p.architecture.summary}</p>
              <ol className="mt-8">
                {p.architecture.layers.map((l, i) => (
                  <li key={l.name} className="relative pb-4 pl-12 last:pb-0">
                    {i < p.architecture.layers.length - 1 && <span aria-hidden className="absolute bottom-0 left-[15px] top-8 w-px bg-gradient-to-b from-accent/60 to-line" />}
                    <span aria-hidden className="absolute left-0 top-3 grid h-8 w-8 place-items-center rounded-full border border-line bg-surface font-mono text-xs text-accent-text">{i + 1}</span>
                    <div className="rounded-2xl border border-line bg-surface p-5">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{l.name}</p>
                      <p className="mt-2 text-pretty"><Rich text={l.detail} /></p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="screens" n={5} title="Screens">
              {[p.shots.filter(s => s.width >= s.height), p.shots.filter(s => s.height > s.width)].map((group, gi) => group.length > 0 && (
                <div key={gi} className={gi === 1 ? `${p.shots.some(s => s.width >= s.height) ? 'mt-10 ' : ''}grid grid-cols-2 items-start gap-5 sm:gap-8` : 'space-y-10'}>
                  {group.map(s => (
                    <figure key={s.src}>
                      <div className={`overflow-hidden border border-line bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] ${gi === 1 ? 'rounded-[1.6rem]' : 'rounded-xl'}`}>
                        <Image src={s.src} alt={s.alt} width={s.width} height={s.height}
                          sizes={gi === 1 ? '(min-width: 768px) 22rem, 45vw' : '(min-width: 1024px) 48rem, 100vw'} className="block w-full" />
                      </div>
                      <figcaption className="mt-3 text-pretty text-sm text-muted">{s.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
              <p className="mt-8 flex gap-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
                <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" />{p.evidenceNote}
              </p>
            </Block>

            <Block id="contributions" n={6} title="My contributions">
              <ul className="space-y-3">
                {p.contributions.map(c => (
                  <li key={c.slice(0, 32)} className="flex gap-3 text-pretty text-lg">
                    <Icon name="check" className="mt-1.5 h-4 w-4 shrink-0 text-accent-text" /><span><Rich text={c} /></span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="decisions" n={7} title="Engineering decisions">
              <ol className="space-y-4">
                {p.decisions.map((d, i) => (
                  <li key={d.title} className="grid gap-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[3rem_1fr]">
                    <span className="font-serif text-4xl italic leading-none text-accent-text">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-semibold"><Rich text={d.title} /></h3>
                      <p className="mt-2 text-pretty leading-relaxed text-muted"><Rich text={d.body} /></p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="results" n={8} title="Results">
              <ul className="space-y-3 rounded-2xl border border-line bg-surface p-6">
                {p.results.map(r => (
                  <li key={r.slice(0, 32)} className="flex gap-3 text-pretty">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"><Icon name="check" className="h-3 w-3" /></span>
                    <span><Rich text={r} /></span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="limits" n={9} title="Honest gaps and next steps">
              <ul className="space-y-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] p-6">
                {p.limits.map(l => (
                  <li key={l.slice(0, 32)} className="flex gap-3 text-pretty">
                    <Icon name="alert" className="mt-1 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" /><span><Rich text={l} /></span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-ink p-8 text-ink-fg sm:p-12">
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">Next case study</p>
              <Link href={`/projects/${next.slug}`} className="group mt-3 inline-flex items-center gap-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {next.name} <Icon name="arrowRight" className="h-7 w-7 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="mt-2 text-ink-muted">{next.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/#contact" variant="accent" icon="mail">Get in touch</ButtonLink>
              <ButtonLink href="/#projects" variant="ghostDark">All projects</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </article>
  )
}
