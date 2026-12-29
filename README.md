# meliharik.dev

Personal website of [Melih Arık](https://meliharik.dev). A minimal, typography-first portfolio built with Next.js.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img src="docs/screenshot-light.png" alt="Screenshot of meliharik.dev">
</picture>

## Features

- **Minimal, content-first design**: single narrow column, quiet link underlines, subtle staggered entrance animation
- **Light / dark theme**: manual toggle persisted in `localStorage`, defaults to system preference, no flash on load
- **Server-side blog feed**: latest posts read from the blog's RSS at build time and refreshed hourly with ISR, no third-party RSS proxy
- **Projects page**: `/projects` shows the selected apps, web products and open-source projects from one data file, each as a card with a picture of its own (store screenshots, the site in a window, a few lines of code) and a filter that works without JavaScript
- **A page for every project**: `/projects/<slug>` is built from the same data, with screenshots and store facts read from the App Store once a day, a few figures, what the project does, a table of facts, and a share card and structured data of its own
- **A project written up**: `/projects/tartu-smart-bike` tells a data analysis with charts drawn in plain HTML and SVG, one colour stepped for each theme, values on hover and a table behind every chart
- **Photo that opens**: the portrait in the header grows into a larger one in a native `<dialog>`, and the large file is fetched only when someone reaches for it
- **SEO-ready**: WebSite, ProfilePage and Person JSON-LD, Open Graph image generated with `next/og`, sitemap, robots, and an `llms.txt` for AI crawlers generated from the same data as the pages
- **Fully static**: every page prerendered, ~100 kB first-load JS
- **Analytics-optional**: Google Analytics and Microsoft Clarity load only when their env vars are set, and never on deploy previews or localhost

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript
- Deployed on [Netlify](https://netlify.com)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

All content lives in typed data files under [`src/lib/data`](src/lib/data). Edit those to make the site yours, and bump `SITE_UPDATED` in [`site.ts`](src/lib/data/site.ts) when you do: the sitemap and the structured data report that date.

After a production deploy on Netlify, the `postbuild` script tells search engines about the changed pages through IndexNow. Local and preview builds skip that step.

## Environment variables

Optional; copy `.env.example` to `.env.local`:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-…`) |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID |

The site builds and runs fine without them, analytics scripts are simply omitted.

Analytics only count visits on the production host. To leave your own visits out, open the site once with `?notrack` in each browser you use (`?track` turns it back on). Clicks on project links are sent to GA4 as `project_click`, and clicks on the email and booking links as `contact_click`.

## Project structure

```
src/
├── app/            # App Router pages, metadata, OG image, sitemap, robots, llms.txt
├── components/     # Shared building blocks, LocalTime, ThemeToggle, TrackClicks
├── lib/data/       # Content: experience, projects and what their pages say, education, talks, site facts
└── types/          # Shared TypeScript interfaces
```

## License

[MIT](LICENSE). Feel free to use this as a starting point for your own site. A link back is appreciated but not required.
