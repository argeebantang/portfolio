'use client'

import { useState } from 'react'
import { Icon } from './icons'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch { /* clipboard blocked: the mailto link still works */ }
      }}
      className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-ink-fg transition-colors hover:border-white/30"
    >
      <Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  )
}
