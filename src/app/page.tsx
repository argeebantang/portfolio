import Link from 'next/link'
import { about, education, experience, hero, heroStats, projects, site, skills, type Project } from '@/content/profile'
import { BrowserFrame, ButtonLink, Container, Em, PhoneFrame, Section, TagList } from '@/components/ui'
import { Icon } from '@/components/icons'
import { TerminalCard } from '@/components/terminal-card'
import { CopyEmail } from '@/components/copy-email'


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  )
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink text-ink-fg">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="glow absolute -left-40 -top-40 h-[36rem] w-[36rem]" />
      <div aria-hidden className="glow absolute -right-32 top-1/3 h-[28rem] w-[28rem] opacity-20" />

      <Container className="relative pb-16 pt-32 sm:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-white/[0.04] px-3 py-1 font-mono text-xs text-ink-muted">
              <Icon name="pin" className="h-3.5 w-3.5 text-accent" />
              {site.role} · {site.location}
            </p>
            <h1 id="hero-title" className="mt-7 text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              {hero.headline.before}<Em tone="dark">{hero.headline.emphasis}</Em>{hero.headline.after}
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">{hero.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#projects" variant="accent" icon="arrowRight">See the case studies</ButtonLink>
              <ButtonLink href={site.resumePath} variant="ghostDark" download icon="download">Résumé</ButtonLink>
              <ButtonLink href={site.github} variant="ghostDark" external icon="arrowUpRight">GitHub</ButtonLink>
            </div>
          </div>
          <TerminalCard />
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-ink-line lg:grid-cols-4">
          {heroStats.map((s, i) => (
            <div key={s.label} className={`py-7 pr-6 ${i % 2 === 1 ? 'pl-6 border-l border-ink-line' : ''} ${i >= 2 ? 'border-t border-ink-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-4xl font-semibold tracking-tight sm:text-5xl">
                  {s.value}{s.unit && <span className="ml-1 font-serif text-2xl italic font-normal text-accent sm:text-3xl">{s.unit}</span>}
                </span>
                <span className="mt-2 block text-sm text-ink-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */

const path = [
  { year: '2016', title: 'BS Information Technology', place: education.school },
  { year: '2016 – 2020', title: 'Technical Support Engineer', place: 'Philam Life AIA' },
  { year: '2020 – 2026', title: 'Software Developer', place: 'Trade Dynamics Consulting' },
  { year: '2025 – 2026', title: 'Personal builds', place: 'Insurance Tracker · KitchenERP' },
]

function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={<>Support taught me what <Em>breaks</Em>. Development taught me how to prevent it.</>}>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed">
          {about.map(p => <p key={p.slice(0, 24)} className="text-pretty">{p}</p>)}
        </div>
        <ol aria-label="Career path" className="relative rounded-3xl border border-line bg-surface p-7">
          {path.map((step, i) => (
            <li key={step.year + step.title} className="relative flex gap-5 pb-7 last:pb-0">
              {i < path.length - 1 && <span aria-hidden className="absolute left-[7px] top-5 h-full w-px bg-line" />}
              <span aria-hidden className={`relative mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${i === path.length - 1 ? 'border-accent bg-accent' : 'border-fg/25 bg-surface'}`} />
              <div>
                <p className="font-mono text-xs text-muted">{step.year}</p>
                <p className="mt-0.5 font-semibold">{step.title}</p>
                <p className="text-sm text-muted">{step.place}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <Section id="skills" index="02" eyebrow="Skills" title={<>Tools I’ve built <Em>real things</Em> with.</>}
      intro="Grouped by what they’re for, with where you can see each one used. Nothing here is listed just to fill a keyword search.">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map(group => (
          <li key={group.label} className="group flex flex-col rounded-3xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-text">
                <Icon name={group.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold">{group.label}</h3>
            </div>
            <div className="mt-5"><TagList items={group.items} label={`${group.label} skills`} /></div>
            <div className="min-h-6 flex-1" aria-hidden />
            <p className="border-t border-line pt-4 text-sm text-muted">
              <span className="font-medium text-fg">Used in</span> · {group.evidence}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <Section id="experience" index="03" eyebrow="Experience" title={<>Six years building <Em>production</Em> systems.</>}>
      <ol className="relative space-y-6">
        {experience.map((job, i) => (
          <li key={job.company} className="rounded-3xl border border-line bg-surface p-6 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{job.role}</h3>
                <p className="mt-1 text-muted">{job.company}</p>
              </div>
              <p className={`rounded-full px-3 py-1 font-mono text-xs ${i === 0 ? 'bg-fg text-bg' : 'border border-line text-muted'}`}>{job.period}</p>
            </div>
            {job.highlights && (
              <ul aria-label="Highlights" className="mt-6 flex flex-wrap gap-2">
                {job.highlights.map(h => <li key={h} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-text">{h}</li>)}
              </ul>
            )}
            {job.summary && <p className="mt-6 text-lg text-pretty">{job.summary}</p>}
            <ul className="mt-5 grid gap-3">
              {job.points.map(p => (
                <li key={p.slice(0, 32)} className="flex gap-3 text-pretty">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-accent-text" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {job.work && (
              <div className="mt-9">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Selected work</p>
                <div className="mt-4 gap-4 lg:columns-2">
                  {job.work.map(w => (
                    <article key={w.name} className="mb-4 break-inside-avoid rounded-2xl border border-line bg-bg p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xl font-semibold tracking-tight">{w.name}</h4>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
                          <Icon name="lock" className="h-3 w-3" />Private codebase
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent-text">{w.role}</p>
                      <p className="mt-4 text-pretty text-[15px] leading-relaxed">{w.what}</p>
                      <ul className="mt-4 grid gap-2.5 text-sm">
                        {w.points.map(p => (
                          <li key={p.slice(0, 32)} className="flex gap-2.5 text-pretty text-muted">
                            <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5"><TagList items={w.stack} label={`${w.name} stack`} /></div>
                    </article>
                  ))}
                </div>
              </div>
            )}
            {job.note && (
              <p className="mt-7 flex gap-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
                <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0" />{job.note}
              </p>
            )}
          </li>
        ))}
        <li className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line px-6 py-5 sm:px-9">
          <p><span className="font-semibold">{education.degree}</span> <span className="text-muted">· {education.school}</span></p>
          <p className="font-mono text-xs text-muted">{education.year}</p>
        </li>
      </ol>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <Section id="projects" index="04" eyebrow="Personal projects" tone="dark" wide
      title={<>Two systems, <Em tone="dark">designed and built</Em> end to end.</>}
      intro="Personal projects, built alone. The case studies cover the problem, the architecture, the decisions I made and the trade-offs, including what is still missing.">
      <ul className="space-y-8">
        {projects.map((p, i) => <ProjectFeature key={p.slug} project={p} reverse={i % 2 === 1} />)}
      </ul>
    </Section>
  )
}

function ProjectFeature({ project: p, reverse }: { project: Project; reverse: boolean }) {
  const portrait = p.shots[0].height > p.shots[0].width
  return (
    <li className="overflow-hidden rounded-[2rem] border border-ink-line bg-ink-2">
      <div className="grid lg:grid-cols-2">
        <div className={`flex flex-col p-7 sm:p-10 ${reverse ? 'lg:order-2' : ''}`}>
          <p className="font-mono text-xs text-ink-muted">{p.kind} · {p.period}</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent">{p.name}</Link>
          </h3>
          <p className="mt-3 text-pretty text-lg text-ink-muted">{p.tagline}</p>

          <ul className="mt-7 space-y-3">
            {p.highlights.map(h => (
              <li key={h.slice(0, 32)} className="flex gap-3 text-pretty text-[15px] leading-relaxed">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent"><Icon name="check" className="h-3 w-3" /></span>
                {h}
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
            {p.facts.slice(0, 3).map(f => (
              <div key={f.label} className="bg-ink-2 p-4">
                <dt className="sr-only">{f.label}</dt>
                <dd><span className="block text-2xl font-semibold">{f.value}</span><span className="mt-1 block text-xs leading-snug text-ink-muted">{f.label}</span></dd>
              </div>
            ))}
          </dl>

          <div className="mt-7"><TagList items={p.stack} label={`${p.name} technologies`} tone="dark" /></div>

          <div className="mt-8 flex flex-wrap gap-3 pt-2 lg:mt-auto lg:pt-8">
            <ButtonLink href={`/projects/${p.slug}`} variant="accent" icon="arrowRight">Read the case study</ButtonLink>
            {p.links.map(l => <ButtonLink key={l.href} href={l.href} variant="ghostDark" external icon="github">{l.label}</ButtonLink>)}
            {p.links.length === 0 && (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-ink-line px-4 py-2.5 text-sm text-ink-muted">
                <Icon name="lock" className="h-4 w-4" /> Private repositories
              </span>
            )}
          </div>
        </div>

        <div className={`relative flex items-center justify-center overflow-hidden border-ink-line bg-ink-3 p-6 sm:p-10 ${reverse ? 'lg:order-1 lg:border-r' : 'lg:border-l'} border-t lg:border-t-0`}>
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
          <div aria-hidden className="glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 opacity-25" />
          {portrait ? (
            <div className="relative flex w-full max-w-md items-start justify-center gap-4 sm:gap-6">
              <PhoneFrame shot={p.shots[0]} sizes="(min-width: 1024px) 14rem, 45vw" className="w-1/2" />
              <PhoneFrame shot={p.shots[1]} sizes="(min-width: 1024px) 14rem, 45vw" className="mt-12 w-1/2" />
            </div>
          ) : (
            <div className="relative w-full">
              <BrowserFrame shot={p.shots[0]} label={`${p.name} · ${p.shots[0].caption.split('.')[0]}`} sizes="(min-width: 1024px) 34rem, 92vw" />
              <BrowserFrame shot={p.shots[1]} label={p.shots[1].caption.split('.')[0]} sizes="(min-width: 1024px) 20rem, 60vw"
                className="absolute -bottom-6 -right-6 hidden w-3/5 sm:block" />
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-ink-fg sm:px-14 sm:py-20">
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div aria-hidden className="glow absolute -right-20 -top-24 h-96 w-96" />
          <div className="relative">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              <span className="text-accent">05</span><span aria-hidden className="h-px w-6 bg-ink-line" />Contact
            </p>
            <h2 id="contact-title" className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Let’s build something that <Em tone="dark">holds up</Em>.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-ink-muted">
              I’m looking for a mid-level full-stack or software engineering role. Email is the fastest way to reach me.
            </p>
            <a href={`mailto:${site.email}`} className="mt-10 inline-block break-all text-2xl font-medium underline decoration-ink-line decoration-2 underline-offset-8 transition-colors hover:decoration-accent sm:text-4xl">
              {site.email}
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${site.email}`} variant="accent" icon="mail">Email me</ButtonLink>
              <CopyEmail email={site.email} />
              <ButtonLink href={site.github} variant="ghostDark" external icon="github">GitHub</ButtonLink>
              <ButtonLink href={site.resumePath} variant="ghostDark" download icon="download">Résumé (PDF)</ButtonLink>
              <ButtonLink href="/resume" variant="ghostDark" icon="arrowRight">Web résumé</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
