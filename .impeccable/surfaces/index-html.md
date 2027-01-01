---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage surface brief

## Scope & mode
Single-page portfolio (index.html). Mode: **Experience** — the work itself leads from the first viewport; the interface recedes into a clean document. Persuasive clarity is a hard requirement of the mode: a first-time visitor (recruiter / hiring manager / engineering peer) must answer five questions within one viewport, in the form's own vocabulary.

## Audience & job
- Audience: technical recruiters, hiring managers, engineering peers skimming candidate signal.
- Job: judge fit fast. Decide within ~30 seconds whether Nick is an AI Engineer worth interviewing.
- Action: click View Work / open GitHub / email / view resume — the contact path must be reachable from the first viewport and repeated at the close.

## Proof & content
- Hero: name, role, and actions beside two close-ups of real product screens (Bay State Catalog Studio batch list, Laplo suggested edit).
- Three visual case studies: Laplo (live screenshot of the example workspace at laplo.app in public/work/), Bay State Catalog Studio (screenshot of the real app with made-up products — repo private), ShopSite-MCP (authored MCP architecture diagram — repo private).
- Experience timeline (employment: Bay State, Atlas, Allegro; education: WPI MS separately).
- Skills in three plain lists; no tiers.
- Dead URLs omitted (ShopSite-MCP repo, bay-state-app.vercel.app, ai-pdf-search, AxolotlAuctions, 7Factor). Resume CTA resolves to the generated /resume.pdf.
- Contact: email, GitHub, LinkedIn. GitHub activity widget removed.

## Constraints
- No NieR styling, ornaments, or decorative game text.
- Normal document scrolling at all viewports (320 → 1440+); sticky header; keyboard/screen-reader semantics default.
- prefers-reduced-motion respected; no mandatory animation before content.

## Chosen direction & memorable moment
"Work in colour" (see DESIGN.md). Full-width colour fields, one per featured project, with large type and real product screens.

## Unresolved decisions
- `public/resume.pdf` ships a generated resume (facts from data.ts only) so all Resume CTAs resolve; owner should replace with their official resume PDF before job applications.
- Laplo screenshot captured Dec 2026; re-capture if the product UI changes materially.
