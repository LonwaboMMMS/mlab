# mLab — Modern Technology Platform

A responsive multi-page redesign for Mobile Applications Laboratory NPC (mLab), built with HTML, CSS, JavaScript modules and Vite.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

Vite writes the deployable site to `dist/`.

## Cloudflare Pages

- Connect this GitHub repository.
- Framework preset: **Vite** (or **None**).
- Build command: `npm run build`.
- Build output directory: `dist`.
- Production branch: `main`.
- No backend, database or environment variables are required for the current front-end build.

The `public/_redirects` file provides the SPA fallback so nested routes and article URLs resolve on Cloudflare Pages.

## Routes

- `/` — Home
- `/who-we-are/` — Who We Are
- `/what-we-do/` — What We Do
- `/what-we-do/tech-ecosystems/`
- `/what-we-do/tech-skills/`
- `/what-we-do/tech-start-ups/`
- `/what-we-do/tech-solutions/`
- `/partners/`
- `/news/` and `/news/:slug/`
- `/resources/`
- `/contact/`

## Project structure

- `src/main.js` — application entry, client-side navigation and interactions
- `src/components.js` — shared navigation, logo, cards, page headings and footer
- `src/pages.js` — route-level page rendering
- `src/data.js` — editable team, article, impact, project and location content
- `src/styles.css` — central design tokens, desktop layout and responsive styling
- `public/assets/brand/` — approved mLab brand assets
- `public/assets/icons/`, `illustrations/`, `backgrounds/` — supporting assets

## Brand assets required

The reusable Logo component references `/assets/brand/mlab-logo.svg`. The original logo has not been supplied to this repository yet; until it is added, the interface falls back to a text-only “mLab” wordmark. Add the approved `mlab-logo.svg`, `mlab-logo-dark.svg`, `mlab-logo-light.svg` and `favicon.ico` here when available. No replacement identity has been created.

## Content integrity and remaining integrations

- The 22 team profiles use staff names and role titles from the brief; biographies were populated from the official mLab Who We Are page where available.
- The nine news records preserve the supplied titles and publication dates. Article pages contain verified editorial summaries and link to the original mLab articles. For legal/content sign-off, migrate the full approved source copy and attachments before treating these as canonical article reproductions.
- Calls, vacancies and deadlines are historical; the UI explicitly warns visitors not to treat them as currently open.
- Partner logo spaces and publication entries are placeholders. No partner identities or publication titles have been invented.
- The contact form validates fields locally and explains that a delivery service has not yet been connected. It does not silently pretend to send messages. Connect an approved form endpoint before launch.
- The FlipHTML5 viewer area is an integration placeholder pending the original publication embed or URLs.
- Impact figures are reproduced from the supplied brief and should be confirmed by mLab before public launch.

## Updating content

Edit the arrays in `src/data.js`. Add team profiles, article records, projects, statistics and locations there; the page components render them from the shared data source.
