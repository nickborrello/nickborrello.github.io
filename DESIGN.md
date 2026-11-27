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

<!-- impeccable:design-map -->
Name: Nicholas Borrello Portfolio
Colors: primary: accent #8c3a2c; neutral: nier-beige #ded8c1; neutral: nier-beige-dim #cfc9b0; neutral: nier-dark #4b4845; neutral: nier-darker #3a3836; neutral: nier-panel #575451 (+1 more in the sidecar)
Fonts: Rajdhani (display, headline, action, utility-action, nav, tag); Inter (body)
Spacing: unit 0.25rem, inline-gap 0.375rem, panel-inset 1rem, page-inset 1.25rem, page-inset-wide 2rem, content-max 64rem
Radius: square 0px
North Star: "Field terminal"
Don't:
- Don't turn the field-terminal reference into a game menu or use decorative telemetry in place of evidence.
- Don't rely on red marks or technical ornaments to communicate meaning by themselves.
Do:
- Do use diagrams, screenshots, and native links to put the engineering work first.
- Do keep essential content visible without animation and honor `prefers-reduced-motion`.
Map: index.css
Map: components/Hero.tsx
Map: components/FeaturedWork.tsx
Map: components/Header.tsx
Map: components/Capabilities.tsx
Map: components/diagrams/SystemsDrawing.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)
