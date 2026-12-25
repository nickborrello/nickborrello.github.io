---
name: Nicholas Borrello Portfolio
description: Full-width colour fields that put real product work first.
colors:
  blue: "#1d3df5"
  ink: "#10122b"
  yellow: "#ffd43a"
  green: "#14532d"
  orange: "#ef5a35"
  umber: "#1c0d08"
  sky: "#c9d4ff"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "6.75rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  square: "0px"
spacing:
  page-inset: "1.25rem"
  page-inset-wide: "4rem"
  content-max: "77.5rem"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.white}"
  button-project:
    backgroundColor: "{colors.umber}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
    height: "3rem"
  nav-item:
    textColor: "{colors.white}"
  nav-item-current:
    textColor: "{colors.yellow}"
---

# DESIGN.md — Nicholas Borrello Portfolio

<!-- impeccable:design-map -->
Name: Nicholas Borrello Portfolio
Colors: blue #1d3df5; ink #10122b; yellow #ffd43a; green #14532d; orange #ef5a35; umber #1c0d08; sky #c9d4ff; white #ffffff
Fonts: Archivo (display at 115% width and weight 800; body at normal width)
Radius: square 0px
North Star: "Work in colour"
Don't:
- Don't bring back the NieR styling: no beige paper, ornament bands, code-style labels, or game text.
- Don't set content in small tracked capitals, tag chips, or bordered boxes.
Do:
- Do lead with real screens and diagrams, large enough to read.
- Do give every featured project its own colour field, taken from the product where it has one.
- Do keep all content visible without scrolling or animation, including in a saved PDF.
Map: index.css
Map: components/Section.tsx
Map: components/Hero.tsx
Map: components/FeaturedWork.tsx
Map: components/Header.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)
