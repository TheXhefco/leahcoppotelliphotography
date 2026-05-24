# Design Prompt for Stitch AI — Leah Coppotelli Photography

> **Paste everything below the line into Stitch AI.** It is written as a single, self-contained brief for a senior UI/UX designer.

---

## ROLE

You are a senior UI/UX designer and creative director with deep expertise in luxury editorial photography portfolios, immersive 3D/WebGL experiences, and conversion-focused service websites. Design a **premium, 3D-animated, fully responsive website** for a wedding and portrait photographer. Deliver high-fidelity screens with a complete, internally consistent design system.

---

## THE BUSINESS

**Name:** Leah Coppotelli Photography
**Owner / Lead Photographer:** Leah Coppotelli
**Category:** Wedding & Portrait Photographer
**Tagline / Positioning:** *Inclusive wedding and portrait photography for nontraditional, unapologetic folks.*
**Service Area:** Philadelphia-based; serving Pennsylvania, New Jersey, and New York (travels widely).
**Experience:** 5+ years.
**Rating:** 5.0 ★ on Google.

**Brand personality:** Warm, authentic, fun, emotionally genuine, editorial, inclusive, and quietly luxurious. Documentary-style storytelling — *not* stiff or overly posed. Leah draws out real emotion by having couples play games and whisper to each other. The brand should feel like a confident, modern artist: refined but never cold, intimate but never amateur.

**Audience:** Engaged couples (including LGBTQ+ and nontraditional couples) and individuals seeking portraits, planning weddings in the PA/NJ/NY region. They value authenticity, personality, and a photographer who "gets" them.

**Do NOT make it feel:** corporate, templated, generic-stock, cold, or like a stiff "wedding industrial complex" vendor. Avoid clichéd script-font-on-a-blurred-flower aesthetics.

---

## DESIGN DIRECTION & MOOD

**Aesthetic keywords:** Editorial luxury · cinematic · soft-organic · warm minimalism · gallery-grade · tactile · emotive.

Think the restraint of a high-end print magazine (Kinfolk, Cereal, Vogue editorial spreads) crossed with a modern interactive portfolio. Imagery is the hero — the UI is a quiet, elegant frame around it. Generous negative space, oversized photography, confident typography, and motion that feels like turning the pages of a beautiful book.

---

## COLOR SYSTEM

A warm, organic, photography-flattering palette. Neutral and muted so that the photos always lead.

| Token | Hex | Use |
|---|---|---|
| `--bg-canvas` | `#F7F3EE` | Primary background (warm bone/ivory) |
| `--bg-deep` | `#1C1A17` | Dark sections, footer, immersive panels (warm near-black) |
| `--surface` | `#EFE8DF` | Cards, raised surfaces |
| `--ink` | `#2B2825` | Primary text (soft warm charcoal — never pure black) |
| `--ink-soft` | `#6B6259` | Secondary text, captions |
| `--accent-clay` | `#B07159` | Primary accent (terracotta/clay — warm, earthy) |
| `--accent-sage` | `#8A9279` | Secondary accent (muted sage, for inclusive/organic feel) |
| `--accent-gold` | `#C9A86A` | Tertiary metallic accent — used sparingly for premium detail |
| `--line` | `#DDD3C7` | Hairline dividers, borders |

Use color with restraint. Photography supplies the vibrancy; the chrome stays neutral. Maintain WCAG AA contrast (ink on canvas, canvas/cream on deep).

---

## TYPOGRAPHY

A refined editorial pairing — an expressive high-contrast serif for display, a clean humanist sans for UI/body, with an optional handwritten accent for personality (referencing Leah's playful, intimate approach).

- **Display / Headlines:** **"Canela"** or **"Ogg"** (high-contrast editorial serif). *Free alternative: **"Fraunces"** (variable, optical sizing) or **"Playfair Display".*** Use for hero statements, page titles — large, confident, tight leading.
- **Body / UI / Navigation:** **"Suisse Int'l"** or **"Neue Haas Grotesk".** *Free alternative: **"Inter"** or **"Söhne" → "Archivo".*** Clean, humanist, highly legible at small sizes.
- **Accent / Signature:** A subtle handwritten/script for Leah's signature, pull-quotes, and section flourishes — **"Reenie Beanie"** sparingly, or a custom signature SVG. Use *very* lightly so it stays premium, not crafty.

**Type scale (desktop):** Hero display 96–120px · H1 64px · H2 40px · H3 28px · Body 17–18px (1.6 line-height) · Caption 13px (tracked +0.04em uppercase for labels). Fluid/responsive via `clamp()`.

---

## 3D & MOTION GUIDELINES

Motion should feel **cinematic, soft, and intentional** — never gimmicky or distracting from the photos. Built with WebGL/Three.js + GSAP/Framer Motion + Lenis smooth scroll.

**Signature 3D moments:**
1. **Hero:** A subtle 3D parallax photo composition — a hero image (or 2–3 layered images) with depth-based mouse parallax, a faint film-grain shader overlay, and a gentle WebGL "displacement" ripple on load. Headline text reveals with a soft mask-up animation.
2. **Gallery transitions:** Image-to-image WebGL displacement/morph transitions (liquid-fade) in the portfolio.
3. **Scroll-driven storytelling:** Pinned scroll sections where images scale, crossfade, and captions slide in (think Apple-style scroll choreography, but soft and warm).
4. **3D tilt cards:** Service/package and featured-work cards with subtle 3D tilt on hover (perspective transform, max ~6°) and a soft shadow lift.
5. **Cursor:** A custom minimal cursor (small dot + expanding ring on interactive elements; "View" / "Drag" labels over galleries).

**Motion rules:**
- Easing: custom cubic-bezier, ease-out dominant (e.g., `cubic-bezier(0.22, 1, 0.36, 1)`). Durations 0.4–0.9s.
- Stagger reveals (60–120ms) for lists/grids.
- Honor `prefers-reduced-motion`: disable parallax/WebGL displacement, keep simple fades.
- Performance: lazy-load 3D, target 60fps, fall back gracefully on low-end/mobile.

---

## GLOBAL COMPONENTS

- **Header / Nav:** Transparent over hero, transitions to frosted/solid `--bg-canvas` on scroll. Left: wordmark logo (set in display serif or signature). Right: minimal nav links (Work, About, Services, Journal, Contact) + a quiet `--accent-clay` "Inquire" button. Mobile: full-screen overlay menu with staggered link reveal and a featured image.
- **Footer:** Dark `--bg-deep` immersive section. Large outline-style "Let's create together" CTA, signature mark, social links (Instagram, Facebook, Pinterest), service-area line (PA · NJ · NY), copyright, and a back-to-top with smooth scroll.
- **Buttons:** Primary (clay fill, cream text, subtle hover lift); Secondary (ink outline → fill on hover); Text link (animated underline draw).
- **Image components:** Rounded-corner (8–12px) or full-bleed editorial frames; lazy-loaded with blur-up placeholder; optional grain overlay.
- **Testimonial card, package card, blog card, form fields** (floating labels, hairline borders).

---

## PAGES (Full Sitemap)

### 1. Home
- **Hero:** 3D parallax photo composition + display headline ("Real moments, beautifully kept" / brand-voice line) + tagline + dual CTA (View Work / Inquire). Scroll cue.
- **Intro/manifesto strip:** Short editorial statement on inclusive, authentic storytelling. Set large in display serif with a signature flourish.
- **Featured Work:** Asymmetric editorial grid (mixed portrait/landscape) of 6–8 standout images with hover zoom + caption reveal. "View full portfolio" link.
- **The Experience:** 3-step horizontal/scroll-pinned section (Connect → Capture → Cherish) with soft icons and short copy reflecting her game/whisper prompt approach.
- **Services teaser:** Weddings · Engagements & Proposals · Couples & Portraits — three 3D tilt cards.
- **Social proof:** 5.0 ★ Google rating + rotating testimonial carousel.
- **Journal teaser:** Latest 3 stories.
- **Closing CTA band** → Contact.

### 2. Portfolio / Work
- Filterable gallery (All · Weddings · Engagements · Couples · Portraits).
- Masonry/editorial layout with WebGL hover transitions; click → **case-study/gallery detail** (immersive full-screen lightbox with smooth swipe + keyboard nav + drag cursor).
- Optional individual "Story" pages per featured wedding (hero, narrative paragraph, scroll-revealed image sequence) — mirrors her blog storytelling style.

### 3. About
- Large editorial portrait of Leah + warm first-person bio (5+ years, Philadelphia-based, her philosophy on trust and emotion).
- "My approach" pull-quotes (use the photographs-feel-more-real-when-clients-trust-me sentiment, paraphrased).
- Signature, fun facts, behind-the-scenes imagery, inclusivity statement (Catalyst Wedding Co. ethos — for everyone).

### 4. Services / Investment
- Package cards (e.g., Elopement / Half-day / Full-day Wedding / Engagement Session / Portrait Session) with what's included, starting-from pricing placeholders, and add-ons.
- FAQ accordion (booking, travel across PA/NJ/NY, timelines, deliverables).
- Clear "Inquire" CTA per package.

### 5. Journal / Blog
- Editorial card grid of real wedding & session stories (mirrors existing blog content like the Barn at Forestville and Chelsea/Hoboken engagement features).
- Individual post template: large hero, generous typography, inline image galleries.

### 6. Contact / Inquire
- Warm intro line + inquiry form (Name, Partner's name, Email, Event date, Event type, Location/venue, How did you hear about me, Tell me your story — textarea).
- Floating-label fields, friendly validation, success state with a personal thank-you message.
- Direct email, social links, service-area note, and average-response-time reassurance.

---

## LAYOUT & GRID SYSTEM

- 12-column grid, max content width ~1440px, generous gutters (32–40px), wide outer margins on desktop.
- Asymmetry encouraged — editorial offset layouts, intentional white space, occasional full-bleed breakouts.
- Spacing scale (8pt base): 8/16/24/40/64/96/160.
- Breakpoints: 1440 / 1024 / 768 / 480. Mobile-first reflow: galleries → single/two-column, nav → overlay, 3D parallax simplified to tasteful fades.

---

## ACCESSIBILITY & QUALITY BAR

- WCAG 2.1 AA: color contrast, focus-visible states, alt text on all imagery, keyboard-navigable galleries and menus.
- `prefers-reduced-motion` fully respected.
- Semantic structure, logical heading order, descriptive link text.
- Fast perceived load: blur-up image placeholders, skeletons, lazy 3D init.

---

## DELIVERABLES

1. High-fidelity desktop + mobile screens for **all pages above**.
2. A **design-system board**: color tokens, full type scale, button/states, form fields, cards, navigation, cursor, and motion specs (easing, durations).
3. Annotations for the **3D/motion moments** (hero parallax, gallery displacement, scroll choreography, tilt cards).
4. One **immersive hero concept** and one **portfolio gallery concept** rendered to a polished, presentation-ready level.

**North star:** When a couple lands on this site, the photography should stop them — and the design should feel like a warm, confident, modern artist who will *get* them. Elegant, emotional, premium, and unmistakably Leah.
