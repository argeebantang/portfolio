import { ButtonLink } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-40 sm:px-8">
      <p className="font-mono text-sm text-accent-text">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page doesn’t exist.</h1>
      <p className="mt-3 text-muted">The link may be out of date.</p>
      <div className="mt-8"><ButtonLink href="/">Go to the home page</ButtonLink></div>
    </div>
  )
}
