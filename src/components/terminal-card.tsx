/**
 * Static rendering of a real KitchenERP test run (verified 3 Dec 2026:
 * 10 unit files / 166 tests, 5 integration files / 87 tests).
 */
export function TerminalCard() {
  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-2xl border border-ink-line bg-ink-2/90 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-ink-line px-4 py-3" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[11px] text-ink-muted">~/kitchen-erp — zsh</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 text-ink-muted sm:text-[13px]">
          <code className="bg-transparent p-0 text-inherit">
            <span className="text-ink-fg"><span className="text-accent">❯</span> npm test</span>{'\n'}
            {'\n'}
            <span className="text-emerald-400">✓</span> <span className="text-ink-fg">unit</span>         10 files  <span className="text-emerald-400">166 passed</span>{'\n'}
            <span className="text-emerald-400">✓</span> <span className="text-ink-fg">integration</span>   5 files   <span className="text-emerald-400">87 passed</span>{'\n'}
            {'  '}real PostgreSQL 16 + Redis 7{'\n'}
            {'  '}incl. concurrent-approval races{'\n'}
            {'\n'}
            <span className="text-ink-fg">Tests</span>  <span className="font-semibold text-emerald-400">253 passed</span> (253){'\n'}
            <span className="text-ink-fg">CI</span>     typecheck · lint · build · tests{'\n'}
            {'       '}required on every pull request
          </code>
        </pre>
      </div>
      <figcaption className="mt-3 text-right font-mono text-[11px] text-ink-muted">KitchenERP test suite · run locally 3 Dec 2026</figcaption>
    </figure>
  )
}
