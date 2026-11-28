# PRODUCT.md: Grevaan Singh Portfolio Website

*Design context for the personal portfolio site. Created November 26, 2026; updated the same day with Grevaan's design answers and the init interview. Read this before any design or build work on the site.*

<!-- impeccable:product-schema 1 -->

## Platform

web

## What it is
A personal portfolio website that shows the apps Grevaan has vibecoded. Each app is a working version of a real analyst task in cybersecurity (SOC, vulnerability management, GRC/audit) and finance, along with a few that combine the two. The site is a front door that lets visitors open each project and judge the thinking behind it.

**Job of the site:** Get Grevaan an interview for entry-level analyst roles: Security / Information Security Analyst (including SOC Tier-1), GRC, Audit, Compliance, Privacy, and Finance / FinTech analyst. These are **not** software-engineering roles, so the site should show judgment, domain knowledge and communication. It should not show off code.

## Users
**Primary: hiring managers digging in.** Security, GRC or finance team leads who open individual projects to decide whether this candidate thinks like an analyst. They click into two or three projects, look for problem, data, method, result and next steps, check domain details, and follow links to the live app and repo.

**Recruiters skimming.** In under a minute they need to see who Grevaan is, which roles he's targeting, and that there is real proof.

**Weighting (confirmed):** both audiences count equally. When they conflict, keep the recruiter essentials (name, target roles, top project, résumé) within one scroll and keep full depth one click away for hiring managers; neither is traded away for the other.

## Positioning
**Finance + cyber crossover (confirmed).** Grevaan prices cyber risk in dollars: the three-point estimating and Monte Carlo methods he used on BAE Systems' Independent Cost Evaluation team, applied to security decisions and explained for a CFO. Neighboring candidates show security certificates or finance coursework; few can show a working tool that turns breach risk into a budget decision.

## Operating Context
Visitors arrive from a résumé link, LinkedIn or an application form, often on a laptop between other tabs, sometimes on a phone. Hiring managers compare candidates by opening two or three projects and reading the write-up, then the live app and the GitHub repo. Each app is built with Claude or Lovable and pushed to Grevaan's GitHub (grevaansingh12); the site will be published on GitHub Pages.

## Brand personality
**Confident · Cinematic · Credible**, with a little warmth. The craft of the site itself is evidence of care. Spectacle opens; substance closes.

## Decisions (November 26, 2026, from Grevaan's references)
References: Yujin's Framer portfolio (stacked 3D photo cards, sky-blue footer with a dotted cursor flow trail, a "hope to connect" sticker), Archie's portfolio (swinging 3D lanyard ID badge, dock nav, certification badge grid), Henry Heffernan (boot screen, zoom into a 3D monitor), Zin (light-to-dark scroll, stacked leadership photo carousel).

- **Centerpiece:** a 3D access badge on a lanyard with Grevaan's headshot, draggable, swings with physics. The cyber identity comes from the access-badge idea, not from hacker costume.
- **Theme:** light with dark moments. Mostly a cool light ground; the work section turns dark on scroll.
- **Accent:** sky / electric blue.
- **Intro:** badge scan → "access granted" (about 2 seconds, skippable, once per session).
- **Extras:** dotted flow-trail cursor footer (this is the "flowing water"), stacked 3D project cards that zoom into the project page, leadership card carousel with Grevaan's event photos, certifications badge grid.
- **Tone:** professional with a bit of personal (soccer, snowboarding, food) and a friendly sign-off.
- **Contact:** email, LinkedIn and GitHub only. No phone number on the public site.

## Anti-references (avoid)
- **Stiff corporate bank:** stock photos, navy boxes, conservative layouts with no personality.
- **Hacker cliché:** green-on-black terminal text, Matrix code rain, hooded figures, padlock icons.

## Design principles
1. **Spectacle opens, substance closes.** Cinematic moments in the intro, hero and transitions. Project pages put readability first.
2. **The intro earns its seconds.** Short, skippable, not replayed within a session.
3. **Every project page answers the same questions.** Problem → data → method → findings → skills and roles → live app and GitHub.
4. **Two paths from the start.** Recruiters get name, target roles, top projects and résumé within one scroll.
5. **Effects degrade gracefully.** Respect `prefers-reduced-motion`; plain fallbacks for 3D and cursor effects; content never depends on WebGL.
6. **Security hygiene is part of the brand.** No secrets, no third-party trackers, honest data, privacy-by-design.

## Evidence on Hand
- Live app with real screenshots: Breach Cost Forecast (`public/img/bcc-*.webp`), its repo and case-study notes (project doc `claude/app-09-breach-cost-forecast.md`).
- Live app with real screenshots: Risk Register + Heat Map (`public/img/rr-*.webp`), its repo and case-study notes (project doc `claude/app-05-risk-register.md`).
- Headshot supplied by Grevaan (`public/img/headshot*.jpg`).
- Résumé and LinkedIn facts (project files). A public résumé copy with the phone number removed: `public/Grevaan-Singh-Resume.pdf`.
- Leadership event photos supplied by Grevaan (`public/img/leadership/*.webp`, metadata stripped): club presentation (President), club members beside a Cynomi banner (Cyber Analyst), Delta Sigma Pi info session (SVP), and the top-left panel of the networking collage with the host's watermark removed (Grant Thornton Empower).
- **Absent, never fabricate:** testimonials or references, employer endorsements, results for in-progress apps and full-colour badges for credentials not yet earned (Security+ stays greyed out until it is passed). Logos supplied by Grevaan for his employers, clubs and issuers are shown small, beside the organisation names.

## Accessibility & Inclusion
**WCAG 2.2 AA (confirmed).** Contrast, keyboard access, visible focus, reduced-motion support and text alternatives for every 3D or canvas effect.

## Content inventory (current)
- Live: App #9 Breach Cost Forecast (https://grevaansingh12.github.io/Breach-Cost-Calculator/, repo grevaansingh12/Breach-Cost-Calculator)
- Live: App #5 Risk Register + Heat Map (https://grevaansingh12.github.io/Risk-Register-Heat-Map/, repo grevaansingh12/Risk-Register-Heat-Map), added 2026-11-28
- In progress: App #1 KEV Patch Prioritizer (Lovable)
- Supporting: résumé, LinkedIn, Bentley Cybersecurity Club (President; previously Cyber Analyst), Delta Sigma Pi (SVP), BAE Systems ICE finance internship, La Hacienda Del Rio, JRBA Services.
