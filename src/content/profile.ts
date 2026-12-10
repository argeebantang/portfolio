/**
 * Single source of truth for everything the site says.
 *
 * Rules for editing (see README):
 * - Personal-project facts must be verifiable in the project's code or git history.
 * - Professional-experience facts come from the resume and must be ones Argee can
 *   explain in an interview. No code, screenshots or internal architecture from
 *   employer systems.
 * - Phone number on the résumé only (/resume and its PDF; owner, 2026-12-10).
 *   No street address on the public site.
 */

export const site = {
  name: 'Argee Bantang',
  role: 'Full-Stack Developer',
  location: 'Quezon City, Philippines',
  email: 'bantangargee@gmail.com',
  /** Shown on the résumé only, not the rest of the site. */
  phone: '0905 047 1326',
  /** The production address, as printed on the résumé. */
  url: 'https://portfolio-argee-bantang.vercel.app',
  resumePath: '/argee-bantang-resume.pdf',
  description:
    'Full-stack developer with five years of professional experience building production web applications in PHP/Laravel and React/Node.js. Case studies with verifiable engineering detail.',
} as const

export const hero = {
  /** Rendered as: before + <em>emphasis</em> + after */
  headline: { before: 'I build business systems that ', emphasis: 'hold up', after: ' in production.' },
  summary:
    'Full-stack developer with five years of experience building production business systems in PHP/Laravel and React/Node.js. I build features end to end — data model, API, UI, and CI/CD on Docker and AWS — and I’ve shipped AI features on the OpenAI and Claude APIs, both at work and in my own products.',
}


export const about = [
  'I spent four years in technical support at Philam Life AIA before moving into development in 2020. From 2020 to September 2026 I was a software developer at Trade Dynamics Consulting International, where I built and maintained production web applications and internal business systems: report optimisation, an internal SQL execution tool, a company-wide ticketing system, APIs, MFA and automated email workflows.',
  'The support years shaped how I build: I care about what happens after the deploy — clear error states, audit trails, and code someone else can debug at 2 a.m. The personal projects below show that in practice.',
]

export type SkillGroup = { label: string; items: string[]; evidence: string; icon: 'server' | 'layout' | 'database' | 'cloud' | 'plug' | 'shield' | 'lock' }

/** Only skills used in the work below. `evidence` says where. */
export const skills: SkillGroup[] = [
  {
    label: 'Backend', icon: 'server',
    items: ['PHP', 'Laravel', 'CakePHP', 'CodeIgniter', 'Node.js', 'TypeScript', 'REST APIs', 'Service / repository layering'],
    evidence: 'Trade Dynamics (incl. the Engagia API and TMS), Insurance Tracker API, KitchenERP',
  },
  {
    label: 'Frontend', icon: 'layout',
    items: ['React', 'Next.js (App Router)', 'Tailwind CSS', 'PWAs / service workers'],
    evidence: 'Engagia (Laravel + React), KitchenERP, Insurance Tracker',
  },
  {
    label: 'Data', icon: 'database',
    items: ['MySQL', 'PostgreSQL', 'Prisma', 'Query optimisation & indexing', 'Transactions & row locking'],
    evidence: 'Report optimisation at Trade Dynamics, KitchenERP concurrency tests',
  },
  {
    label: 'Auth & Security', icon: 'lock',
    items: ['JWT', 'bcrypt', 'custom sessions', 'RBAC', 'MFA', 'Zod validation'],
    evidence: 'MFA at Trade Dynamics. KitchenERP: JWT sessions, bcrypt passwords, 6-role access control in middleware, Zod on every API route',
  },
  {
    label: 'Infrastructure & CI/CD', icon: 'cloud',
    items: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD pipelines', 'Docker', 'AWS (EC2, ECR, RDS, S3, CloudFront)', 'Redis & BullMQ', 'Cron / schedulers'],
    evidence: 'Engagia release workflow at Trade Dynamics. Insurance Tracker: GitHub Actions builds to ECR and deploys to EC2 and S3/CloudFront. KitchenERP: tests run in CI on every PR',
  },
  {
    label: 'Integrations', icon: 'plug',
    items: ['Google Maps API', 'OpenAI API', 'Claude API', 'Firebase Cloud Messaging', 'Transactional email (Resend)', 'QR labels & camera scanning', 'Stripe (learning)'],
    evidence: 'Engagia client integration API, Google Maps in BoxTrakker, ticketing chatbot, KitchenERP email & QR, push reminders',
  },
  {
    label: 'Quality', icon: 'shield',
    items: ['Vitest', 'Integration tests on real Postgres/Redis', 'Playwright', 'Code review'],
    evidence: 'KitchenERP (253 tests in CI), this site',
  },
]

/**
 * A product worked on at an employer. Written from Argee's account and a read of the
 * code Argee had access to — described in words only: no code, screenshots, client
 * names, hostnames or internal URLs.
 */
export type WorkProject = {
  name: string
  what: string
  role: string
  points: string[]
  stack: string[]
}

export type Job = {
  role: string
  company: string
  period: string
  summary?: string
  points: string[]
  highlights?: string[]
  work?: WorkProject[]
  note?: string
}

export const experience: Job[] = [
  {
    role: 'Software Developer',
    company: 'Trade Dynamics Consulting International Inc.',
    period: '2020 – Sep 2026',
    highlights: ['2× faster reports', '1M+ monthly records', 'Client integration API', 'Release automation (CI/CD)', 'Doovop ticketing & SLA', 'OpenAI chatbot', 'Google Maps API', 'MFA', 'Mentoring'],
    summary: 'Developed, maintained, enhanced and troubleshot production web applications and internal business systems.',
    points: [
      'Contributed to the development and maintenance of Engagia, a Sales Force Automation (SFA) platform supporting sales operations and business workflows.',
      'Optimised reports over 1M+ monthly sales records, making them about 2× faster through query optimisation, indexing and caching.',
      'Designed a centralised SQL execution tool (TMS) that runs one query against every client company’s database, across multiple servers, in a single click, reducing manual errors.',
      'Major contributor to the development and deployment of Doovop, the company-wide ticketing and work-management platform (React + Laravel) used daily by internal teams and by clients, and integrated an OpenAI API–powered chatbot to help handle routine queries.',
      'Built and maintained REST APIs, implemented multi-factor authentication, and automated email workflows with cron jobs and event-based triggers.',
      'Worked with QA and support on production issues, took part in code reviews, and mentored junior developers.',
    ],
    work: [
      {
        name: 'Engagia',
        role: 'Major contributor · client integration API',
        what:
          'A multi-tenant field sales and distribution platform: a web portal for sales, warehouse and reporting teams, and an Android app for field staff that works offline and syncs through a REST API. Each client company has its own database. The newer version of the platform is built on Laravel and React; the client integration API runs on CakePHP.',
        points: [
          'Built a client-facing REST API that lets client companies manage their own Engagia data from their ERP and back-office systems: list, view, create and update across about 30 resources, including products and units of measure, accounts and branches, deals and discounts, sales orders, invoices, van sales and warehouse inventory.',
          'List endpoints support per-field filters with operators, field selection, sorting and pagination, so a client system pulls only the records it needs.',
          'Every query is locked to the caller’s company: the API key decides which company and database a request reaches, and no client-supplied filter can override it.',
          'Writes take a single record or a batch, validate every field, check that referenced account, branch, warehouse and product codes exist, and return per-item errors instead of failing silently.',
          'Built the release workflow in GitHub Actions: when a pull request merges to master, it brings the UAT, hotfix, enhancement and develop branches back in line with master, publishes a dated GitHub release with a changelog grouped by change type, and posts the release notes to the team’s Discord.',
        ],
        stack: ['Laravel', 'React', 'CakePHP 3 (client API)', 'PHP', 'MySQL', 'REST / JSON', 'PHPUnit', 'GitHub Actions'],
      },
      {
        name: 'Doovop',
        role: 'Major contributor · ticketing & work management',
        what:
          'The company’s ticketing and work-management platform. Every task and bug is managed in it, and client users raise their own tickets there too. It is used daily by multiple internal teams.',
        points: [
          'Major contributor to its development and deployment, across the React front end and the Laravel back end.',
          'One place for internal tasks and bugs and for tickets raised by client users, with dashboards, reports and SLA tracking.',
          'Integrated an OpenAI API–powered chatbot that helps handle routine queries.',
        ],
        stack: ['React', 'Laravel', 'PHP', 'OpenAI API'],
      },
      {
        name: 'TMS',
        role: 'Designer & developer · internal admin tool',
        what:
          'An internal admin tool for running SQL across every client company’s database and managing client companies and their users. Each client has its own database, spread over several servers, so without a central tool a fix or a check means visiting each database one by one. TMS does it in one click.',
        points: [
          'Built TMS into the Laravel admin web app: one query, run against every active client database across multiple servers, from a single screen.',
          'The same admin app handles client administration: adding new companies, and creating, editing and removing users.',
          'Wrote its schema-check engine as a separate Node.js / Express microservice. It reads the active client databases from a central config table, compares each one’s tables and columns with the reference schema, and reports missing tables, missing columns and extra columns per client.',
          'Clients are checked in parallel, and an unreachable database is reported as an error for that client instead of failing the whole run.',
          'Database credentials stay server-side: the service never returns usernames or passwords in its responses.',
        ],
        stack: ['Laravel', 'PHP', 'Node.js', 'Express', 'MySQL', 'Docker'],
      },
      {
        name: 'BoxTrakker',
        role: 'Developer · truck tracking with Google Maps',
        what:
          'A delivery tracking system that records when shipments leave and when they arrive, with a web app and a mobile app used by drivers, dispatchers, warehouse staff and customers. It shares its database and logins with Engagia, so deliveries line up with the orders and invoices behind them.',
        points: [
          'Integrated the Google Maps API to track delivery trucks on a map, so deliveries can be followed between departure and arrival.',
        ],
        stack: ['PHP', 'CodeIgniter', 'MySQL', 'Google Maps API', 'Web + mobile'],
      },
    ],
    note: 'Company code and screens are confidential, so these are written descriptions only. I am happy to walk through the engineering in an interview.',
  },
  {
    role: 'Technical Support Engineer',
    company: 'Philam Life AIA',
    period: '2016 – 2020',
    points: [
      'Troubleshot software, hardware, application and system issues and supported users through technical incidents.',
      'Investigated problems, documented issues and fixes, and assisted with system maintenance.',
    ],
  },
]

export const education = {
  degree: 'BS Information Technology',
  school: 'STI College Novaliches',
  year: '2016',
}

/* ------------------------------------------------------------------ */
/* Personal projects                                                   */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; alt: string; width: number; height: number; caption: string }
export type Decision = { title: string; body: string }
/** note: short line shown under the project's buttons, e.g. a caveat about a demo */
export type Link = { label: string; href: string; note?: string }

export type Project = {
  slug: string
  name: string
  tagline: string
  period: string
  kind: string
  stack: string[]
  facts: { value: string; label: string }[]
  links: Link[]
  /** Shown on the home page card. */
  highlights: string[]
  overview: string
  problem: string
  challenges: string[]
  architecture: { summary: string; layers: { name: string; detail: string }[] }
  contributions: string[]
  decisions: Decision[]
  results: string[]
  limits: string[]
  shots: Shot[]
  evidenceNote: string
}

export const projects: Project[] = [
  {
    slug: 'kitchen-erp',
    name: 'KitchenERP',
    tagline: 'Centralised, real-time inventory and operations system for a multi-branch business: central kitchens supply outlets, with full audit trails.',
    period: 'Jun – Nov 2026',
    kind: 'Personal project · sole developer',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL 16', 'Prisma', 'Redis', 'BullMQ', 'Claude API', 'Resend', 'QR codes', 'PWA', 'Tailwind CSS', 'Vitest', 'GitHub Actions', 'Docker'],
    facts: [
      { value: '253', label: 'automated tests, all run in CI on every PR' },
      { value: '39', label: 'data models across 41 migrations' },
      { value: '6', label: 'roles with separation of duties' },
      { value: '152', label: 'commits over 12 planned weeks' },
    ],
    links: [{
      label: 'Live demo',
      href: 'https://kitchenerp-argee.eastasia.cloudapp.azure.com/',
      note: 'The AI features are switched off on the demo to save on API costs. Email me if you’d like them turned on.',
    }],
    highlights: [
      'Centralised real-time inventory: stock per kitchen and outlet updates live, and every change is an append-only ledger row tied to the document that caused it.',
      'Receiving and releasing: deliveries received against purchase orders, and transfers between locations counted on arrival, with any shortfall logged and valued.',
      'Order processing and fulfilment: purchase requests to purchase orders, outlet stock requests fulfilled by transfers, and recipe-driven production orders.',
      'Product conversions: unsold stock is turned into a new product through a conversion recipe, using the soonest-expiring lots first and carrying the original cost into the new product.',
      'Executive dashboards, costing and reports: every batch costed at that day’s ingredient prices with planned-vs-actual variance, a costing dashboard, a weekly management summary, and 7 reports that export to formatted Excel and PDF.',
      'Seven AI features on the Claude API, including a natural-language assistant that runs SQL only through a read-only database role.',
      'Notification bell and email notifications: the right people are told the moment something needs them, reminded if an approval waits over 24 hours, and emailed daily and weekly PDF reports.',
      'Item codes, lot and expiry tracking, and QR-labelled transfers that outlets receive by scanning the label with a phone.',
      'Access control and audit trails: 6 roles with separation of duties and a decision history on every approved document.',
    ],
    overview:
      'KitchenERP is a centralised inventory and operations system for a multi-branch food business: central kitchens (commissaries) buy raw materials and produce, and outlets sell (the example business is a Filipino roast-pork chain). It covers real-time inventory across locations, receiving and transfers with QR labels and phone scanning, purchasing, order fulfilment, recipe-driven production and product conversions, lot and expiry tracking, costing, dashboards and reports, notifications, and role-based access with audit trails.',
    problem:
      'A food business like this loses money in the gaps between steps: goods cooked from the wrong lot, stock moved twice, purchases approved by the person who requested them, and cost per kilo nobody can explain. The system has to keep stock exact under concurrent use, enforce who may approve what, and make cost and waste visible.',
    challenges: [
      'Two accountants approving the same document at the same moment must move stock exactly once.',
      'Finished goods expire. Conversions, transfers and sales must take the soonest-expiring lot first (FEFO), never an expired one, and never a lot waiting to be written off.',
      'Unsold stock is turned into a different product. The conversion must take the leftover from the right lots, carry its real cost into the new product, start a fresh expiry, and never let two conversions use the same stock.',
      'Nobody may approve their own work — including admins — while one inbox still shows everything waiting.',
      'Letting an LLM answer questions from live data without giving it a way to change or over-read that data.',
      'Approvals stall when nobody knows something is waiting — the right people must hear about it at once, and again if it sits too long, without being spammed.',
      'Outlet staff receive deliveries on their phones, sometimes with no signal, and every box needs to reach the right count form fast.',
      'Emails are sent by background jobs that can be retried — a retry must never mean a manager gets the same report twice.',
    ],
    architecture: {
      summary:
        'A Next.js App Router application with a strict three-layer backend, a separate worker process for jobs, and Redis for queues and real-time updates.',
      layers: [
        { name: 'Middleware', detail: 'The single place that authenticates: verifies the JWT (httpOnly cookie, Edge-safe `jose`) and applies role guards per path and method.' },
        { name: 'Route handlers', detail: 'Validate input with zod and map service results to HTTP. Server Components call services directly.' },
        { name: 'Services', detail: 'Hold the business rules and return `{ success, data } | { success, error, status }` instead of throwing.' },
        { name: 'Repositories', detail: 'The only code that touches Prisma. They own transactions and row locks.' },
        { name: 'Worker', detail: 'A separate Node process consuming BullMQ jobs: notifications, email, AI work, and clock-driven jobs on the Asia/Manila calendar.' },
        { name: 'Real time', detail: 'Services publish changes on Redis pub/sub; the browser receives them over Server-Sent Events.' },
        { name: 'Costing', detail: 'Each batch is costed as Σ ingredient quantity × the reference price in force on its production date; cost per kg divides by the actual yield, and variance against plan captures yield loss and price changes together. The figures are written in the same UPDATE that approves the run and never recomputed, because prices can be back-dated. A missing price blocks approval. A costing dashboard shows 12-week trends, cost per product per week, the 10 most expensive batches, and losses from write-offs and transit shortfalls as a share of production cost, with server-rendered SVG charts.' },
        { name: 'Reports', detail: 'Seven reports: Production Summary, Cost per Batch, Inventory Movement, Procurement, Waste & Write-off, End-of-Day Snapshot and Weekly Management Summary. Each returns one DTO that the page, a formatted Excel workbook (frozen headers, filters, real number formats) and an A4 PDF all render, so the three can never disagree. Filters live in the URL, so a report can be bookmarked, and each role sees only the reports it may open.' },
        { name: 'Notifications', detail: 'About 25 events notify the people who must act: approvers when a purchase request, order, production plan, conversion, write-off or transfer is submitted, and the requester when it is decided. Daily jobs flag low stock, lots near expiry and stock mismatches. Every notification goes through one path: save it, push it to the bell over SSE, queue its email. The bell shows unread counts and links each item to its document. An hourly sweep reminds approvers of anything waiting 24 hours, then again at 48, 72 and so on: once per step, even if two runs overlap.' },
        { name: 'Email', detail: 'Resend over plain `fetch` with a 15-second timeout, on its own rate-limited queue (2 a second). Notification emails mirror the in-app bell. Scheduled jobs cover low stock, expiry, approval escalation, an end-of-day branch snapshot at 21:00 and a Monday weekly summary; the snapshot and summary arrive with the report attached as a PDF. Admin → Email sets each user’s notification address, sends a test email and lists every email sent, skipped or failed; report pages have an “Email PDF” button.' },
        { name: 'QR & mobile', detail: 'Transfers print an A6 PDF label with a QR code; the installable PWA scans it with the phone camera (`qr-scanner`) and opens that transfer’s count form, or staff type the number when there’s no signal.' },
      ],
    },
    contributions: [
      'Sole developer: data model, backend, UI, tests, CI and Docker image.',
      'Planned the work as a 12-week roadmap and shipped it through 45 merged pull requests, with a dated design note for each task in the repo’s docs folder.',
      'Wrote the integration-test harness that rebuilds a dedicated Postgres test database from migrations and refuses to run against anything not named `_test`.',
    ],
    decisions: [
      {
        title: 'Expected status in the UPDATE’s WHERE clause',
        body: 'Status changes are conditional updates (`updateMany` with the expected current status). If another request got there first the count is 0 and the service returns a conflict instead of applying the change twice. Approvals that move stock additionally take `SELECT … FOR UPDATE` row locks in a fixed order to avoid deadlocks.',
      },
      {
        title: 'Services return results, not exceptions',
        body: 'Every service returns a typed success-or-error result with an HTTP status. Route handlers stay thin, and expected business failures (“not your own work”, “insufficient stock”) never travel as exceptions.',
      },
      {
        title: 'Converting one product into another',
        body: 'A conversion recipe is a second kind of BOM: it makes one finished good from another, plus added ingredients (in this business, leftover roast pork becomes a stew the next day). The kitchen records what it used and made, and accounting approves. Approval runs in one transaction: the source comes out of its soonest-expiring unexpired lots, the added ingredients out of stock, and the output goes in as a new lot with its own expiry. Cost per unit = (the source lots’ recorded cost + added ingredients at that day’s prices) ÷ output. Pending conversions reserve their source so two can’t count the same stock, and an output over twice the recipe is refused as a likely typo.',
      },
      {
        title: 'A locked-down database role for the AI assistant',
        body: 'SQL written by the model runs through a separate `kitchen_ai_reader` Postgres login whose grants are defined in a migration. Each query is wrapped as a subquery with our own LIMIT, inside a READ ONLY transaction with a statement timeout. The system computes the figures; Claude explains them. Spend is logged per call against a monthly budget.',
      },
      {
        title: 'A QR code can’t send anyone off-site',
        body: 'The label encodes the transfer’s full URL so any phone camera can open it, but the in-app scanner never follows scanned text. It accepts only this app’s own origin and the exact `/inventory/transfers/<id>` path shape, and turns everything else — another site, a plain number, junk — into “not a transfer label”.',
      },
      {
        title: 'Emails that can’t be sent twice',
        body: 'Every send carries an idempotency key (`notification-<id>`, `report-<jobId>`), so when BullMQ retries a job after a timeout, Resend returns the first result instead of sending again. Failures are classified as retryable (busy, rate-limited, unreachable) or not, and every attempt is written to an email log. Without an API key, sends are logged as skipped and the in-app bell still works.',
      },
      {
        title: 'Costs are recorded at sign-off, not recalculated',
        body: 'A batch’s cost, cost per kg and variance are stored when accounting approves it, in the same UPDATE as the status change, and each stock movement keeps the unit cost it used. Recomputing later would let a back-dated price change a figure that was already signed off. Reports and the dashboard only read these recorded costs.',
      },
      {
        title: 'One report, three formats that can’t disagree',
        body: 'Every report builds a single DTO of figures and tables, each column tagged with a kind (money, quantity, date). The web page, the Excel export (exceljs) and the PDF are renderers of that DTO, so they always show the same numbers. Totals are the exact sum rounded once, and the report says so instead of forcing rounded rows to match.',
      },
      {
        title: 'Money and quantities as Decimal',
        body: 'Costs, prices and weights use Prisma `Decimal` end to end, so cost per kg and variance are exact rather than floating-point approximations.',
      },
      {
        title: 'Run the production build in CI',
        body: 'CI runs typecheck, lint, Prisma validation, the production build and all tests. The build step was added after two production-only bugs (bcrypt pulled into the Edge runtime, a broken lint config) reached main.',
      },
    ],
    results: [
      '253 automated tests (166 unit, 87 integration against real PostgreSQL and Redis). I ran the full suite locally while preparing this page: all 253 passed.',
      'Concurrency tests fire two approvals of the same document simultaneously and assert stock moves exactly once.',
      'Merging is blocked until CI (typecheck, lint, build, tests) passes.',
      'The live demo has no real users yet, so there are no user or performance metrics to report.',
    ],
    limits: [
      'Built for one business’s workflow. Multi-tenant support is out of scope.',
      'Items are identified by code and QR label: there is no barcode scanning, no product variants (size, colour) and no bin-level warehouse locations yet.',
    ],
    shots: [
      { src: '/projects/kitchen-erp/procurement-approvals.png', alt: 'KitchenERP approvals inbox listing purchase requests, a conversion and production plans, oldest first, with approve and reject actions', width: 1440, height: 900, caption: 'Approvals inbox. On documents the signed-in user submitted, the actions are replaced by “another approver decides it”.' },
      { src: '/projects/kitchen-erp/notification-bell.png', alt: 'KitchenERP dashboard with the notification bell open, showing a 9+ unread badge and items such as WO-000270 is waiting for approval and TRF-000268 arrived short at Cubao Outlet', width: 1440, height: 900, caption: 'The notification bell. Each item names the document, says what happened and who did it, and links straight to it. New ones arrive live, without a refresh.' },
      { src: '/projects/kitchen-erp/email-settings.png', alt: 'KitchenERP Admin Email page showing the Resend connection, a send-test-email button, 204 sent and 18 failed in the last 7 days, and each user’s notification email address', width: 1440, height: 900, caption: 'Admin → Email: the provider connection, a test send, the last 7 days sent / skipped / failed, and each person’s notification address, kept separate from their login. Addresses replaced with a placeholder.' },
      { src: '/projects/kitchen-erp/conversion.png', alt: 'KitchenERP conversion order CNV-000061, approved: 3 kg of Lechon made into 3.4 kg of Lechon Paksiw, with the stock moved and a recorded cost of 476.31 pesos per kg', width: 1440, height: 900, caption: 'A product conversion: 3 kg of leftover stock made into 3.4 kg of a new product. Approval took the source from its lot and the added ingredients from stock, and created a new lot with its own expiry and cost per kg.' },
      { src: '/projects/kitchen-erp/production-order-detail.png', alt: 'KitchenERP production order detail showing status timeline from draft to completed and the stock moved with unit costs', width: 1440, height: 900, caption: 'A completed production run: status history, actual yield against plan, and every ingredient taken out at its dated price.' },
      { src: '/projects/kitchen-erp/receive-phone.png', alt: 'KitchenERP Receive screen on a phone with a Scan a label button, a transfer-number search box and incoming transfers with Count what arrived buttons', width: 1082, height: 2202, caption: 'Receiving on a phone: scan the label or type the number, then count what arrived.' },
      { src: '/projects/kitchen-erp/transfer-label.png', alt: 'KitchenERP A6 transfer label RTN-000075 from Cubao Outlet to Main Commissary with a QR code, the lot inside and its use-by time', width: 596, height: 840, caption: 'The printed A6 label: QR code, route, every lot inside with its use-by time, and a fallback for no signal.' },
      { src: '/projects/kitchen-erp/report-production-summary.png', alt: 'KitchenERP Production Summary report for last week with Download Excel, Open PDF and Email PDF buttons, period and kitchen filters, headline cost figures and a by-product table', width: 1440, height: 900, caption: 'One of the seven reports. The same figures export to a formatted Excel workbook or a PDF, or are emailed as a PDF; period and kitchen filters live in the URL.' },
      { src: '/projects/kitchen-erp/costing.png', alt: 'KitchenERP weekly costing dashboard with production cost, losses and a 12-week bar chart', width: 1440, height: 900, caption: 'Weekly costing: production cost, losses from write-offs and transfer shortfalls, week by week.' },
      { src: '/projects/kitchen-erp/dashboard.png', alt: 'KitchenERP dashboard with the Ask KitchenAI box, stat cards and AI insight cards', width: 1440, height: 900, caption: 'Dashboard with the KitchenAI assistant and stored AI insights.' },
    ],
    evidenceNote: 'Screenshots are from a local run with the project’s fictional seed data. Facts above were checked against the repository on 3 Dec 2026.',
  },
  {
    slug: 'insurance-tracker',
    name: 'Insurance Expiry Tracker',
    tagline: 'A mobile PWA that reminds you before policies expire, with push notifications you can trust.',
    period: 'Dec 2025 – Jul 2026',
    kind: 'Personal project · sole developer',
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'React 19', 'Vite', 'MUI', 'Firebase Cloud Messaging', 'Docker', 'AWS EC2 / ECR / RDS / S3 / CloudFront', 'GitHub Actions'],
    facts: [
      { value: '2', label: 'repos: Laravel API and React PWA' },
      { value: '110', label: 'commits (46 API, 64 PWA)' },
      { value: '3', label: 'retry attempts per device, 5 → 15 → 60 min' },
      { value: 'Push', label: 'deploys on every push to main' },
    ],
    links: [],
    highlights: [
      'Per-device delivery records, so a failed push is retried for that device alone without duplicating it on healthy ones.',
      'The service worker acknowledges each push, which separates “FCM accepted it” from “the phone actually got it”.',
      'Laravel API in Docker on EC2 via ECR, frontend on S3 + CloudFront, both shipped by GitHub Actions on push to main.',
    ],
    overview:
      'A small, real tool: add insurance policies with an expiry date and a photo of the document, see what is active, expiring soon or expired, and get a push notification on your phone before anything lapses.',
    problem:
      'Paper policies and calendar reminders are easy to miss. The hard part is not storing dates — it is making reminders actually arrive: web push on installed PWAs fails in ways that are invisible to the sender, and naive retries spam the devices that did get the message.',
    challenges: [
      'FCM accepting a message does not mean the device displayed it.',
      'One user can have several devices, and a token can go stale whenever Firebase rotates it.',
      'Duplicate notifications from conflicting service workers and foreground vs background message handling.',
      'Testing reminders on a real phone without mixing test records into real data.',
    ],
    architecture: {
      summary: 'A Laravel REST API with a scheduler, and a React PWA. Each side deploys independently.',
      layers: [
        { name: 'React PWA', detail: 'React 19 + Vite with vite-plugin-pwa; the Firebase messaging service worker is registered on its own scope so it does not collide with the PWA service worker.' },
        { name: 'Laravel API', detail: 'Controllers with form-request validation and API resources; business logic in services (expiry status, notifications, retries, settings with cache).' },
        { name: 'Scheduler', detail: 'Expiry check every minute and retry pass every five minutes, run by `schedule:work` under supervisord in the same container as nginx and php-fpm.' },
        { name: 'Storage', detail: 'MySQL on RDS. Document photos on S3, served through temporary signed URLs that are cached just under their expiry.' },
        { name: 'Delivery', detail: 'GitHub Actions builds the API image, pushes to ECR and redeploys on EC2 over SSH (then runs migrations); the PWA is synced to S3 with a CloudFront invalidation.' },
      ],
    },
    contributions: [
      'Sole developer of both repositories: API, PWA, database schema, Docker image and both deploy pipelines.',
      'Diagnosed and fixed a series of push-delivery problems in production (service-worker scope conflicts, duplicate notifications, message shape differences between the Firebase console and the Admin SDK).',
    ],
    decisions: [
      {
        title: 'Delivery rows per device, not per notification',
        body: 'Each send creates one `notification_deliveries` row per device token: pending → sent → delivered, or failed → retried with backoff (5, 15, 60 minutes, at most three attempts) → skipped if the token is gone or no longer eligible. An earlier design marked the whole batch failed, which re-sent duplicates to devices that had already received it.',
      },
      {
        title: 'Acknowledgement from the service worker',
        body: 'Every push carries its delivery IDs and an ack URL. The service worker posts them back on arrival, so “delivered” is a fact reported by the device, not an assumption. The ack is accepted even after a delivery was marked failed, because web-push TTL can deliver late.',
      },
      {
        title: 'Delivery records are an audit trail, not foreign keys',
        body: 'Deliveries snapshot the token instead of referencing `fcm_tokens`, because tokens are deleted as soon as FCM reports them stale and the history must survive. Stale tokens from the same Firebase installation are also removed when a device registers a new one.',
      },
      {
        title: 'Developer mode scoped to one device',
        body: 'A password-protected developer mode tags records and tokens with the device ID, so test reminders go only to the testing phone and never reach real notifications.',
      },
      {
        title: 'Calendar days, not hours',
        body: 'Reminder frequency (daily, every 3 days, weekly) compares calendar days in the app’s configured timezone, after a bug where hour-based differences skipped or repeated reminders.',
      },
    ],
    results: [
      'Deployed on AWS with automated deploys on every push to main for both the API and the PWA.',
      'Push notifications now carry end-to-end delivery status per device.',
      'A personal tool, so there are no user metrics to report.',
    ],
    limits: [
      'Built as a single-user tool: the API has no authentication yet, so the repositories stay private and there is no public demo. Adding Sanctum token auth is the next step before anyone else uses it.',
      'Automated tests are still the Laravel scaffold — the delivery logic is the first thing I would cover.',
    ],
    shots: [
      { src: '/projects/insurance-tracker/dashboard.png', alt: 'Insurance tracker mobile dashboard with active, expiring soon and expired counts and a list of sample policies', width: 1082, height: 2202, caption: 'Dashboard: counts by status, search, filters, days-left badges and quick renew.' },
      { src: '/projects/insurance-tracker/calendar.png', alt: 'Insurance tracker calendar view for December with dots on days that have expiries', width: 1082, height: 2202, caption: 'Calendar view of upcoming expiries.' },
    ],
    evidenceNote: 'The repositories are private. Screenshots show the real PWA running locally with sample records and the account name masked. Facts above were checked against both repositories on 3 Dec 2026.',
  },
]

export function getProject(slug: string) {
  return projects.find(p => p.slug === slug)
}
