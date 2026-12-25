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

<!-- impeccable:design-schema 1 -->

## Overview

**Creative North Star: "Work in colour"**

The page is a stack of full-width colour fields. The opening is blue, each featured project owns a colour, and the type is large enough to carry a section without ornaments. Real product screens are the only pictures.

## Colors

Source: `index.css`.

- **Blue**: header, opening, and closing band; links and role names on white. White text on it.
- **Yellow**: the main action, the current navigation link, and the Skills band. Ink text on it.
- **Green**: Bay State, from the product's own header. White text on it.
- **Orange**: Laplo, from the product's own accent. Umber text on it, never white.
- **Sky**: ShopSite. Ink text on it.
- **White**: experience, education, and smaller projects.

Keep normal text at 4.5:1 or better on every field.

## Typography

- One family, Archivo. Headings use the `display` utility: 115% width, weight 800, tight tracking.
- The hero name runs from 2.875rem to 6.75rem, section headings from 2.25rem to 4rem, and project titles from 2rem to 3.125rem.
- Body text is 17px and nothing on the page is smaller than 14px. Use sentence case throughout.

## Layout

- `Band` supplies the full-width field, the gutters, and a 77.5rem content rail. `Section` adds the anchor and heading.
- Project visuals and copy pair from 1024px and alternate sides. The three highlights sit below them in columns from 768px.
- The header is sticky. It is one row from 768px and two rows below that; `--spacing-header` matches its height so anchors land correctly.

## Components

- **Primary action:** yellow, ink text, 48px tall. **Project action:** umber, white text, 48px tall. Both turn white on hover.
- **Text links:** a 2px underline that thickens on hover.
- **Focus:** a white ring inside an ink halo, visible on every field.
- **Screens:** no frame, with a solid offset shadow beneath.
- **ShopSite diagram:** HTML text rather than a scaled image, so its labels stay readable on phones.

## Print

Colour fields are kept in print because white text depends on them.

## Do's and Don'ts

- Do lead with real screens and diagrams, large enough to read.
- Do give every featured project its own colour field, taken from the product where it has one.
- Do keep all content visible without scrolling or animation, including in a saved PDF.
- Don't bring back the NieR styling: no beige paper, ornament bands, code-style labels, or game text.
- Don't set content in small tracked capitals, tag chips, or bordered boxes.
