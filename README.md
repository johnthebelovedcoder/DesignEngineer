# Timilehin Oripeloye — Design Engineer Portfolio

Portfolio and case studies for **Timilehin Oripeloye**, a Design Engineer working across product design and frontend engineering on web and mobile.

**Live:** https://johnthebelovedcoder.github.io/DesignEngineer/

## Case studies

| Project | What it is | Stack |
| --- | --- | --- |
| **BioAssetPro** | Farm ERP for Nigerian livestock operations where every operational record is also a financial posting | React, TypeScript, double-entry ledger UI |
| **CityRider** | Courier operations platform: dispatcher console, rider queue, customer portal, public tracking | Next.js 15, NestJS 10, Turborepo, PostgreSQL, Prisma |
| **CredBevy** | Consumer lending and wallet product shipping to Android, iOS and web | Flutter, Dart, Laravel |
| **Ariya** | End-to-end event planning platform — websites, registries, guests, vendors, ticketing, budgets, seating | React, Vite, NestJS, Prisma, PostgreSQL |

Client work delivered via **Airovia Technologies**.

## Tech stack

- **React 19** with React Router 7
- **Vite** for build and dev server
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Framer Motion** for transitions, wrapped in `MotionConfig reducedMotion="user"`
- **Lucide React** for iconography

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173/DesignEngineer/
npm run build
npm run preview
npm run lint
```

## Deploying

```bash
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

The site is served from the `/DesignEngineer/` base path (`vite.config.js`). Because GitHub Pages
has no SPA rewrite rule, `public/404.html` encodes the requested path into a query string and
`index.html` restores it before React Router mounts — so deep links such as
`/DesignEngineer/project/ariya` work when shared or indexed.

## Structure

```text
public/
  assets/          Project screenshots
  404.html         SPA deep-link redirect for GitHub Pages
  favicon.svg      Monogram favicon
  og-image.png     1200×630 social preview card
  robots.txt
  sitemap.xml
src/
  components/      Button, Navbar, ProjectCard, TimelineItem, Layout
  sections/        Hero, About, SelectedWork, Skills, Experience, Contact, Footer
  pages/           HomePage, CaseStudyPage
  data/content.js  All copy, projects and experience — the single source of truth
  context/         Dark mode (light is the default; dark is opt-in and remembered)
```

All copy lives in `src/data/content.js`. Editing the portfolio means editing that one file.

## Accessibility

- Skip link to main content
- Visible `:focus-visible` ring across interactive elements
- `prefers-reduced-motion` honoured in both CSS and Framer Motion
- Alt text on every project image
