import type { Metadata } from 'next'
import { education, experience, hero, projects, site, skills } from '@/content/profile'
import { ButtonLink } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Résumé',
  description: `Résumé of ${site.name}, ${site.role}.`,
  alternates: { canonical: '/resume' },
}

/**
 * Printable résumé. `npm run resume:pdf` prints this page to public/argee-bantang-resume.pdf,
 * so the PDF never drifts from the site content.
 */
export default function Resume() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-8 print:max-w-none print:p-0">
      <div className="no-print mb-8 flex flex-wrap gap-3">
        <ButtonLink href={site.resumePath} download>Download PDF</ButtonLink>
        <ButtonLink href="/" variant="secondary">Back to portfolio</ButtonLink>
      </div>

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-1 text-lg">{site.role}</p>
        <p className="mt-2 text-sm text-muted">
          {site.location} · {site.phone} · <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
          {' · '}<a className="underline" href={site.url}>{site.url.replace(/^https:\/\//, '')}</a>
        </p>
      </header>

      <section className="mt-6" aria-labelledby="r-summary">
        <h2 id="r-summary" className="border-b border-line pb-1 text-sm font-semibold uppercase tracking-wider text-accent-text">Summary</h2>
        <p className="mt-2 text-sm leading-relaxed">{hero.summary}</p>
      </section>

      <section className="mt-5" aria-labelledby="r-skills">
        <h2 id="r-skills" className="border-b border-line pb-1 text-sm font-semibold uppercase tracking-wider text-accent-text">Skills</h2>
        <dl className="mt-2 space-y-1 text-sm">
          {skills.map(g => (
            <div key={g.label} className="flex gap-2"><dt className="w-28 shrink-0 font-medium">{g.label}</dt><dd>{g.items.join(', ')}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mt-5" aria-labelledby="r-exp">
        <h2 id="r-exp" className="border-b border-line pb-1 text-sm font-semibold uppercase tracking-wider text-accent-text">Experience</h2>
        {experience.map(job => (
          <div key={job.company} className="mt-3 break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-x-4 text-sm">
              <p><span className="font-semibold">{job.role}</span> · {job.company}</p>
              <p className="text-muted">{job.period}</p>
            </div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
              {job.points.map(p => <li key={p.slice(0, 32)}>{p}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-5" aria-labelledby="r-proj">
        <h2 id="r-proj" className="border-b border-line pb-1 text-sm font-semibold uppercase tracking-wider text-accent-text">Personal projects</h2>
        {projects.map(p => (
          <div key={p.slug} className="mt-3 break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-x-4 text-sm">
              <p><span className="font-semibold">{p.name}</span> · {p.stack.slice(0, 6).join(', ')}</p>
              <p className="text-muted">{p.period}</p>
            </div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
              {p.highlights.map(h => <li key={h.slice(0, 32)}>{h}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-5" aria-labelledby="r-edu">
        <h2 id="r-edu" className="border-b border-line pb-1 text-sm font-semibold uppercase tracking-wider text-accent-text">Education</h2>
        <p className="mt-2 text-sm"><span className="font-semibold">{education.degree}</span> · {education.school} · {education.year}</p>
      </section>
    </div>
  )
}
