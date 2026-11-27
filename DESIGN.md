---
name: Grevaan Singh Portfolio
description: An analyst's access credential. Security-printed badge, cool card stock, electric-blue security ink.
colors:
  card-stock: "#F2F5F9"
  white: "#FFFFFF"
  ink: "#0B1222"
  ink-soft: "#26324A"
  muted: "#4F5C75"
  security-blue: "#1E56F0"
  security-blue-deep: "#1440C4"
  sky: "#8EC8FF"
  night: "#070B16"
  on-night: "#E8EEF8"
  on-night-muted: "#A3B1CA"
  strap-blue: "#1749D6"
  chip-gold: "#C9A54E"
  dusk: "#1B2747"
  night-surface: "#101830"
  reader-top: "#18223F"
  reader-led: "#24345F"
  dock-icon: "#CFD9EA"
  hover-wash: "#DFEAFF"
  footer-pale: "#CFE6FF"
  sky-wash: "#E9F1FF"
  footer-sky: "#8EC2FF"
  footer-blue: "#3F86F2"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.5
  card-title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.05
  heading-sm:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
  sub:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body-lg:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  small:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 500
    lineHeight: 1.4
  monogram:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1
rounded:
  sm: "8px"
  md: "14px"
  lg: "18px"
  xl: "24px"
  pill: "999px"
spacing:
  pad: "clamp(20px, 5vw, 72px)"
  section: "18vh"
  gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.security-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.security-blue-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "52px"
  button-on-night:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "52px"
  tag-on-night:
    textColor: "{colors.on-night-muted}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  dock:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.xl}"
    padding: "7px"
---

# Design System: Grevaan Singh Portfolio

## Overview

The site is Grevaan's access credential. Its world is security printing, the craft shared by banknotes, cheques and ID cards: cool white card stock, electric-blue security ink, guilloche rosettes and wave fields, microprint rules, one gold smart-card chip and one iridescent foil seal. That world connects his two fields (finance and security) without falling into either cliché, the navy bank or the green-on-black hacker console.

The page is light, with one dark moment: the Work section, where night falls through a fade band as it scrolls in and lifts again before About. Spectacle opens (badge-scan intro, 3D badge on a lanyard, zooming project stacks); substance closes (case-study pages built for reading).

## Colors

### Primary
- **Security Blue** (`#1E56F0`): the ink. Primary buttons, the badge header band, the lanyard, guilloche line work, list markers, case-study "with controls" figures. Deepens to `#1440C4` on hover.

### Secondary
- **Sky** (`#8EC8FF`): light and signal only. The scan line, the reader LED, focus rings, the live-status dot, text selection. Never a fill for large areas on light grounds.

### Neutral
- **Card Stock** (`#F2F5F9`): the page ground. Cool, never cream.
- **Ink** (`#0B1222`) for text, **Ink Soft** (`#26324A`) for long copy, **Muted** (`#4F5C75`) for metadata (5.6:1 on card stock).
- **Night** (`#070B16`) is the Work section's stage, with **On Night** (`#E8EEF8`) and **On Night Muted** (`#A3B1CA`) for text.

### Named Rules
- **The One Ink Rule:** blue is the only chromatic ink. Gold appears once (the chip), iridescence once (the foil seal), both only on the badge.
- **The Night Rule:** the Work section is solid night. Night falls and lifts inside its top and bottom padding (short fade bands through navy Dusk `#1B2747`), so text never sits on an in-between grey and the effect needs no script.

## Typography

Bricolage Grotesque (self-hosted variable) is the display voice: heavy (800), tight (-0.035 to -0.04em), set large. Geist (self-hosted variable) carries everything else. Numbers in tables and dates use tabular figures.

### Hierarchy
- Display (name, "Let's talk."): up to 6rem, line-height 0.9.
- Section headings: up to 5.5rem, revealed by the scan line.
- Project and case titles: 2.2 to 3.2rem (the case-study page title stays in this range; display size is only for the name and "Let's talk."); leadership card titles 2rem; case-study section heads 1.75rem.
- Lede 1.35rem, sub 1.25rem, large body 1.15rem, body 1.0625rem (measure 66ch on case pages).
- Buttons 1rem semibold; small text 0.95rem; labels and metadata 0.9rem Muted. No eyebrows above headings.

## Layout

Generous, asymmetric. The hero is a 1.1 / 0.9 split with the badge on the right; on phones the badge sits above the name and the primary action stays in the first viewport. Sections breathe at 12 to 22vh vertical padding. Case-study sections are a 240px heading column beside a reading column. A floating dock (bottom center) is the only navigation.

## Elevation & Depth

Depth comes from physical objects, not from UI chrome: the 3D badge, the tilted screenshot stacks with perspective, the leadership deck of cards. Shadows are soft and offset downward (`0 30px 60px -28px`). The one glow is the blue radial bloom under the project stack, and sky glow on the scan line and live dot.

## Shapes

Corners come from one scale: 8px (skip link, focus ring), 14px (buttons, dock buttons, intro badge), 18px (screenshots, work paper), 24px (deck cards, about photo, dock, card reader), pills for tags. Seals and stickers are round or scalloped.

## Components

### Buttons
Primary: Security Blue, white text, 52px tall, 14px radius, blue drop shadow, lifts 1px on hover. Secondary: transparent with an ink-22% border that darkens on hover. On night: white with ink text.

### Navigation
The dock: an ink pill of icon buttons with tooltips, fixed bottom center, résumé separated by a hairline.

### Access badge (signature)
A CR80-proportioned card drawn to canvas: blue header band with wave field and rosette, "ACCESS / Analyst · Class of 2027", photo, gold chip, foil seal, "Cleared for" fields, name in display type, microprint, barcode. Back: "If found, please hire." Hangs from a printed strap in a Rapier physics rope; draggable anywhere over the hero.

### Project stack (signature)
Three screenshots stacked in perspective; the back sheets peek up and left, fan out on hover, tilt with the pointer, and the top sheet zooms to fill the screen when opened.

### Work paper (case-study header)
A white sheet with a faint blue wave field, the case's facts as a definition grid (prepared by, date, scenario, method, basis, how it was built) and a microprint rule along its foot. It carries the security-printing world into the reading pages.

### Organisation logos
Each employer, club, school and credential issuer shows its own logo, background removed, at icon height beside its name: about 52px tall (never wider than its date) and centred under the timeline date (36px beside it on phones), 46px for the Bentley shield, centred on its line, 40px beside each role in the leadership list (not on the cards), and a 92×52 slot in the credentials list so the names line up (92×68 for industry certifications). Logos are decorative (`alt=""`) because the name is always written next to them. A certification that is still in progress shows its badge greyed out at half opacity until it is earned. In the contact list, LinkedIn keeps its own blue, and GitHub's mark takes the link colour.

## Do's and Don'ts

- Do draw security-print patterns (rosettes, wave fields, microprint) as line work in blue.
- Do keep project pages calm and readable; save motion for the intro, hero and transitions.
- Do respect reduced motion: no intro, static badge, no scroll tweens, no trail.
- Don't use green terminal text, code rain, padlocks or hooded figures.
- Don't use stock photos, gradient text, glass panels or eyebrow labels.
- Don't show a credential's badge in full colour before it is earned.
- Don't place a logo without its organisation's name beside it.
