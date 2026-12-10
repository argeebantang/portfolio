# Argee Bantang — portfolio

Personal portfolio: Next.js 15 (App Router), TypeScript, Tailwind CSS 4. Every page is prerendered as static HTML.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What |
|---|---|
| `src/content/profile.ts` | **All site copy** — hero, about, skills, experience, projects and case studies. Edit this, not the components. |
| `src/app/page.tsx` | Home page sections |
| `src/app/projects/[slug]/page.tsx` | Case-study template (one page per project in `profile.ts`) |
| `src/app/resume/page.tsx` | Printable résumé; the PDF is generated from it |
| `public/projects/*` | Project screenshots |
| `public/argee-bantang-resume.pdf` | Generated résumé (`npm run resume:pdf`) |
| `tests/site.spec.ts` | Playwright QA suite |

## Content rules

- Personal-project claims must be checkable in that project's code or git history. Numbers on the site were verified on 3 Dec 2026 (KitchenERP: 253 tests run and passing, 39 Prisma models, 41 migrations, 152 commits, 45 merged PRs; Insurance Tracker: 46 + 64 commits).
- Employer work comes from the résumé and Argee's own account. Engagia and BoxTrakker may be named (Argee confirmed this) and described in words, but never with code, screenshots, client names, hostnames or internal URLs. The QA suite fails on known employer hostnames, client names and private repo names.
- Phone number on the résumé only (`/resume` and its PDF); no street address anywhere public. The QA suite fails if either appears where it should not.
- KitchenERP screenshots use its fictional seed data. Insurance Tracker screenshots are the real PWA running against sample records, with the hard-coded account name masked.

## Update the résumé PDF

After changing `profile.ts`:

```bash
npm run build && npm start            # in one terminal
npm run resume:pdf                    # in another; writes public/argee-bantang-resume.pdf
```

## QA (Playwright)

```bash
npx playwright install chromium       # once
npm run test:e2e                      # builds, serves and tests desktop, tablet and phone
```

Checks: HTTP 200 on every page, no console errors, no broken images, no horizontal overflow, one `h1` and alt text everywhere, axe WCAG 2.1 AA (serious/critical), every internal link and `#anchor` resolves, navigation reaches each section, the mobile menu closes, the PDF downloads, external project links are live, unknown routes 404, and a list of forbidden strings (phone, IPs, AWS hosts and account IDs, employer product names) never appears.

Options: `BASE_URL=https://your-domain npm run test:e2e` tests a deployed site; `PW_CHANNEL=msedge` (or `chrome`) uses an installed browser; `SKIP_EXTERNAL=1` skips the GitHub link check.

On WSL, Playwright's Chromium needs system libraries once: `sudo npx playwright install-deps chromium`.

## Deploy

Vercel: import the repo; no configuration needed. Set `NEXT_PUBLIC_SITE_URL` to the final domain (e.g. `https://argeebantang.dev`) so canonical URLs, the sitemap and Open Graph tags use it. Any Node host works too: `npm run build && npm start`.
