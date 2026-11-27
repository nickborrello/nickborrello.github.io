---
name: Nicholas Borrello Portfolio
description: A field-terminal visual system for an engineering portfolio.
colors:
  nier-beige: "#ded8c1"
  nier-beige-dim: "#cfc9b0"
  nier-dark: "#4b4845"
  nier-darker: "#3a3836"
  nier-panel: "#575451"
  nier-grid: "#a19d8a"
  accent: "#8c3a2c"
typography:
  display:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: "2.5rem"
    letterSpacing: "0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  action:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  utility-action:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: "1rem"
    letterSpacing: "0.14em"
  nav:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.14em"
  tag:
    fontFamily: "Rajdhani, Inter, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.06em"
rounded:
  square: "0px"
spacing:
  unit: "0.25rem"
  inline-gap: "0.375rem"
  panel-inset: "1rem"
  page-inset: "1.25rem"
  page-inset-wide: "2rem"
  content-max: "64rem"
components:
  button-primary:
    backgroundColor: "{colors.nier-darker}"
    textColor: "{colors.nier-beige}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.nier-panel}"
  button-outline:
    backgroundColor: "rgb(207 201 176 / 30%)"
    textColor: "{colors.nier-darker}"
    typography: "{typography.utility-action}"
    rounded: "{rounded.square}"
  button-text:
    textColor: "{colors.nier-darker}"
    typography: "{typography.action}"
    height: "2.75rem"
  nav-item:
    textColor: "{colors.nier-dark}"
    typography: "{typography.nav}"
    rounded: "{rounded.square}"
  nav-item-current:
    backgroundColor: "{colors.nier-darker}"
    textColor: "{colors.nier-beige}"
  skill-tag:
    backgroundColor: "{colors.nier-beige}"
    textColor: "{colors.nier-darker}"
    typography: "{typography.tag}"
    rounded: "{rounded.square}"
  capability-panel:
    backgroundColor: "rgb(207 201 176 / 30%)"
    rounded: "{rounded.square}"
    padding: "{spacing.panel-inset}"
  systems-drawing:
    textColor: "{colors.nier-darker}"
    width: "28rem"
---

# DESIGN.md — Nicholas Borrello Portfolio

<!-- impeccable:design-schema 1 -->

## Overview

**Creative North Star: "Field terminal"**

NieR: Automata is seasoning, not skin. The portfolio uses warm paper, charcoal ink, Rajdhani lettering, and a single machine-red accent. The field-terminal influence adds character without making the site behave like a game menu.

**Key Characteristics:**
- Clean, scrollable engineering document with the work in the foreground.
- Flat tonal surfaces, squared forms, and restrained technical linework.
- Readable type, native navigation, and motion that never gates information.

## Colors

Source: `index.css`. The frontmatter preserves the names and values of the site's CSS color tokens.

### Primary

- **Machine Red** (`accent`): role labels, link feedback, keyboard focus against paper, and small markers. Use paper for focus against charcoal.

### Neutral

- **Warm Paper** (`nier-beige`): page ground and light ink on inverted surfaces.
- **Dim Paper** (`nier-beige-dim`): tinted panels, alternate rows, and secondary text on charcoal.
- **Soft Charcoal** (`nier-dark`): body copy, secondary labels, and translucent rules.
- **Deep Charcoal** (`nier-darker`): primary text, filled actions, and the strongest linework in technical drawings.
- **Panel Charcoal** (`nier-panel`): the lighter hover fill for charcoal actions.
- **Grid Stone** (`nier-grid`): decorative hairlines, drafting marks, and the scrollbar thumb; not body text.

On Warm Paper, Deep Charcoal is about 8.2:1, Soft Charcoal 6.4:1, and Machine Red 5.3:1. Maintain at least 4.5:1 for normal text when recombining tones.

## Typography

- **Rajdhani** (500/600/700) gives headings, controls, and tags their technical character. Reserve tracked uppercase for short navigational labels, tags, and compact utility actions. Titles and the primary hero action stay in natural case.
- **Inter** (400/500/600) handles summaries, case study details, and experience copy. Body text is generally 14–16px; the hero summary uses a 1.625 line height.
- The hero name scales from 2.5rem to 6rem. Section headings step from 1.875rem to 2.25rem; project titles step from 1.5rem to 1.875rem. The display and headline tokens show their upper sizes.

## Layout

- Center sections on a 64rem content rail with 20px inline padding, increasing to 32px at 640px. Leave the document scrollable; use sticky anchor navigation rather than custom section paging.
- The header tightens spacing, wordmark size, and Resume padding below 360px so the masthead stays on one row on narrow phones.
- Stack the opening on mobile and set the introduction beside the systems drawing from 768px. Featured project visuals and copy pair from 1024px. Skill groups use one, two, then three columns at the base, 640px, and 1024px widths.
- Keep spacing on the 4px grid. Use 4–6px within short icon/label groups and separate document sections more generously than their contents.

## Elevation & Depth

- Use tonal layering rather than heavy shadows: light page, dim panel tints, and charcoal for primary actions and high-contrast detail within drawings. A fixed, low-opacity 4px mesh and sparse vector guides sit behind content.
- The existing `shadow-sm` is a minor lift on selected navigation and some featured-work elements. Slight offset text shadows are used selectively on section headings, not on body copy or the hero name.
- Feedback defaults to 180ms on the shared deceleration curve. A 500ms rise and fade is used for section entrances; the hero identity and work heading remain immediately readable.

## Shapes

- Square controls and panels, 1px rules, and small corner brackets. Where an edge needs softening, keep the radius at 2px or less. Hairlines generally use low-opacity Soft Charcoal.
- Decorative square and diamond marks may reinforce a state; labels, contrast, and native semantics must still carry it without the mark.

## Components

### Actions

- **Primary:** the charcoal “View work” link uses light lettering, 16px horizontal padding, and a 44px minimum target. Hover uses Panel Charcoal. **Text:** GitHub and Email use the same display weight without a box; hover changes to Machine Red and underlines. See `components/Hero.tsx`.
- **Outline:** selected project links use a dim-paper tint, a 1px Soft Charcoal outline, 8px × 16px padding, and tracked 12px text; hover inverts. Use visible 2px keyboard outlines with a 2px offset. See `components/FeaturedWork.tsx`.

### Navigation

- Work, Experience, Skills, and About are real anchors. The current link inverts to charcoal and light ink and uses `aria-current`. Navigation sits in the masthead from 768px and in its own row below that; the wordmark's adjacent role appears from 1024px. See `components/Header.tsx`.

### Skill Tags and Capability Panels

- Static tags use a paper fill, square 1px border, 4px × 10px padding, and 12px Rajdhani. They're not filters or buttons. Panels collect them inside a dim tint, 16px inset, and light bracket corners. See `components/Capabilities.tsx`.

### Systems Drawing

- Use a paper-toned, static cutaway as a secondary figure beside the introduction. Keep the drawing and the three real-text labels in separate columns so the labels can wrap. The illustration is decorative to assistive technology; the caption and list describe the systems it depicts. See `components/diagrams/SystemsDrawing.tsx`.

## Do's and Don'ts

- Do use diagrams, screenshots, and native links to put the engineering work first.
- Do keep essential content visible without animation and honor `prefers-reduced-motion`.
- Don't turn the field-terminal reference into a game menu or use decorative telemetry in place of evidence.
- Don't rely on red marks or technical ornaments to communicate meaning by themselves.
