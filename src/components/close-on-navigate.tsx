'use client'

import { useRef, type ReactNode } from 'react'

/** A <details> menu that closes when one of its links is clicked. Still works without JS. */
export function CloseOnNavigate({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  return (
    <details
      ref={ref}
      className={className}
      onClick={e => {
        if ((e.target as HTMLElement).closest('a')) ref.current?.removeAttribute('open')
      }}
    >
      {children}
    </details>
  )
}
