# Grevaan Singh · Portfolio

Personal portfolio for Grevaan Singh (Finance & Technology, Bentley University, class of 2027), aimed at entry-level GRC and audit, security operations, and finance analyst roles. Each project is a working version of a task an analyst does on the job, with the thinking written up next to it.

**Live site:** https://grevaansingh12.github.io/Portfolio/

## What's on it

- **Intro:** a badge taps a card reader, a scan line passes, access is granted (once per browser session, skippable with the button, Esc or Enter).
- **Hero:** a 3D access badge on a lanyard, draggable, with physics. Falls back to a flat badge with reduced motion or no WebGL.
- **Work:** projects as tilted screenshot stacks that zoom into a case study written like an analyst's work paper.
- **About, Leadership, Credentials, Contact:** experience timeline, a leadership card deck, grouped credentials, and a footer with a dotted cursor trail.

## Projects

| Project | Status | Links |
|---|---|---|
| Breach Cost Forecast: FAIR-style Monte Carlo cyber-risk calculator | Live | [App](https://grevaansingh12.github.io/Breach-Cost-Calculator/) · [Repo](https://github.com/grevaansingh12/Breach-Cost-Calculator) |
| Risk Register + Heat Map: inherent → residual → target scoring, priced in dollars, held to risk appetite | Live | [App](https://grevaansingh12.github.io/Risk-Register-Heat-Map/) · [Repo](https://github.com/grevaansingh12/Risk-Register-Heat-Map) |
| KEV Patch Prioritizer: CISA KEV + FIRST EPSS patch ranking, live data | Live | [App](https://kev-patch-prioritizer.lovable.app) · [Repo](https://github.com/grevaansingh12/KEV-Patch-Prioritizer) |

## Built with

React, TypeScript and Vite; Three.js, React Three Fiber and Rapier for the badge; GSAP and Lenis for motion; self-hosted Bricolage Grotesque and Geist fonts. Built with Claude.

## Privacy and security

- No trackers, cookies, analytics or third-party requests. Fonts and images are self-hosted.
- A Content Security Policy in `index.html` limits the page to its own files.
- The public résumé omits the phone number.

## Accessibility

Built to WCAG 2.2 AA: visible focus, keyboard navigation with focus moved on every in-page jump, text alternatives for the 3D badge and canvas effects, reduced-motion support, and no horizontal scrolling down to 360px.

## Run locally

```bash
npm ci
npm run dev      # development server
npm run build    # production build into dist/
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`. One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

## Design notes

`PRODUCT.md` records who the site is for and the decisions behind it; `DESIGN.md` records the design system (colors, type, spacing, components).
