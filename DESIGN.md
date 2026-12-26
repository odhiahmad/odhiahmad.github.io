---
name: Odhi Ahmad portfolio
description: Every product served on one table, like hidang service in a Padang restaurant
colors:
  table: "#0f4b39"
  table-deep: "#0a382a"
  on-table: "#ffffff"
  on-table-soft: "#c8dcd2"
  kunyit: "#ffc533"
  on-kunyit: "#1b1500"
  paper: "#ffffff"
  soft: "#eff4f1"
  ink: "#12201b"
  muted: "#51615a"
  line: "#d9e2dd"
  link: "#0f5e45"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.5rem + 3.4vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 1.8vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "12px"
  shot: "14px"
  panel: "24px"
spacing:
  gutter: "20px"
  gutter-wide: "32px"
  section: "72px"
  section-wide: "112px"
components:
  button-primary:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.on-kunyit}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#ffd466"
---

# Design System: Odhi Ahmad portfolio

## Overview

**Creative North Star: "Hidang"**

In a Padang restaurant every dish arrives at once and covers the table. The page opens the same way: real product screens laid across a banana-leaf green table, each one a link to its section. It closes with the bill, a till receipt that counts the projects. Between those two moments the page is plain paper, so the products carry the color.

**Key Characteristics:**
- Green ground at the start and the end, quiet paper in between
- Real screens only, never illustrations of screens
- One typeface, two weights in most places
- One yellow action per view

## Colors

Leaf green and turmeric, on white paper with a slight green tint in the greys.

- **Table** (#0f4b39): hero, navigation, and contact.
- **Kunyit** (#ffc533): the primary action, the active language, and focus rings on green. In dark mode it is also the link color.
- **Paper and Soft** (#ffffff, #eff4f1): alternating section backgrounds.
- **Ink and Muted** (#12201b, #51615a): text and secondary text.
- **Link** (#0f5e45): links and icons on light backgrounds.

Dark mode, by system preference: paper #0c1512, soft #14211c, ink #e8efeb, muted #9db0a7, line #26362f, link #ffc533.

**The Own Color Rule.** Each App Store panel uses its product's own ground: PasteDeck #0b0a0a, LeanPDF #b23419, Rapih #2445d4, Taman Ceria #bfe4ff. Product colors stay inside their panel.

## Typography

Plus Jakarta Sans everywhere, chosen to match Loka Kasir. The receipt is the only exception and uses the system monospace, because receipts are printed that way.

- **Display** (600, up to 4rem): hero title only.
- **Headline** (600, up to 2.75rem): section titles.
- **Title** (600, 1.125rem): items inside a section.
- **Body** (400, 1rem, 1.6): text, at most 68 characters wide. Lead paragraphs are 1.125rem.

Sentence case, no closing period on headings and labels.

## Layout

A 1200px container with 20px gutters, 32px from 768px. Sections have 72px of vertical space, 112px from 768px. From 1024px, project groups and experience use a 260px label column next to the content. The hero table is absolutely positioned from 1024px and stacks under the text below that.

## Elevation & Depth

Flat, apart from the screens on the table, which cast one soft shadow (`0 24px 48px -12px rgb(3 20 14 / 0.55), 0 4px 10px rgb(3 20 14 / 0.25)`). Everything else separates with a background step or a 1px line.

## Shapes

Controls 12px, screenshots 14px, app panels 24px. The bill has a torn zigzag edge.

## Components

- **Buttons:** 48px tall. The primary is kunyit with dark text, the quiet one is 10% white on green. Both press to 98%.
- **Links:** weight 600 in link color, underlined on hover, at least 44px tall. External links carry an arrow icon and a note for screen readers.
- **Dish:** a real screen on the table, tilted up to 7 degrees. Hover or focus lifts it 10px and straightens it.
- **Project row:** a native `details` element with thumbnail, name, type, and year. Opens to the story, link, and screenshots.
- **Viewer:** a native modal `dialog`. Arrow keys move between images, Esc closes, focus returns to the thumbnail.
- **Bill:** counts come from `TALLY` in `lib/content.ts`. It prints once when scrolled into view.
- **CV PDF:** two A4 pages in each language, from `scripts/cv/cv-en.html` and `cv-id.html`. Green header, 33mm date column, 9.3pt body, and real app icons for the App Store apps. Keep one reading order and native list markers, so CV readers extract the text correctly.
- **Icons:** the set in `components/icons`, colored by `currentColor`.

Motion uses one easing, `cubic-bezier(0.22, 1, 0.36, 1)`, except the bill, which prints in steps. All of it is off under reduced motion, and no content waits for it to become visible.

## Do's and Don'ts

### Do:
- **Do** use a real screenshot for every new product, exported as WebP.
- **Do** keep text at 4.5:1 contrast or higher in both modes and on every app panel.
- **Do** write every string in both languages.

### Don't:
- **Don't** add small labels above headings or number the sections.
- **Don't** use kunyit for decoration.
- **Don't** tilt anything outside the hero table.
