# Product

## Platform

web

## Stack

Astro (static output) + TypeScript, Tailwind CSS 4 and shadcn/ui (React, rendered at build time). No animation libraries. No CMS and no server: all editable content lives in Astro Content Layer collections with Zod schemas so a remote loader can replace the local ones later. Deploy target: Coolify (Docker image: pnpm build + nginx). A contact form is planned; it will bring React Hook Form and a separate Hono service. Confirmed by Mauricio on 2026-12-23.

## Users

Business owners and independent professionals (Latin America and the US) who need a new website or want to improve the one they have. They arrive from Instagram, LinkedIn, referrals or a shared link, usually on a phone, and judge in seconds whether Mauricio can make their brand look serious and work well online. Hypothesis carried from the content brief; not yet validated with data.

## Product Purpose

Personal site and portfolio of **Mauricio Correa — UI/UX design, web development and applied AI**. It presents his four connected services (UI/UX experience design, website and store development, AI and automation, corporate identity), proves them with real case studies, and turns visits into conversations on WhatsApp or email. The site itself is the main portfolio piece. Success: contact clicks, time spent in case studies, Lighthouse ≥ 90 across the board.

## Positioning

One person connects brand identity, interface design and development end to end, so an idea keeps its intention from the first sketch to the published site, and then makes that site work for the business with AI and automation . More than 14 years in digital design, more than 6 in web development. Copy is tool-agnostic everywhere except About, which lists his tools: the rest sells outcomes (clear, fast, converting, less manual work), never a specific stack, because Mauricio picks the technology per project. Projects list their scope (UI/UX, e-commerce, bilingual site…), not tools.

## Operating Context

Bilingual: Spanish (default, `/`) and English (`/en`). Replaces maurouix.com ("MauroUIX"), which will 301-redirect to mauriciocorread.com, project slugs preserved. Mauricio picks the technology per project; the site names tools only in About. No AI/automation case study exists yet: that service has no related projects until there is real evidence.

## Capabilities and Constraints

- Pages: Home, Projects index, 13 case studies, Services, About, Contact, 404 (ES + EN).
- Contact channels: WhatsApp +57 302 372 5631; email contacto@mauriciocorread.com; Instagram @mauriciocorread (confirmed in the content brief), LinkedIn /in/mcorread, Facebook /MauricioCorreaD.
- Undecided: project years (only Daca Trader = 2024), contact form.

## Brand Commitments

- Brand name: Mauricio Correa. Professional title: "UI/UX Web Designer & Web Developer". Voice: first person, close, professional, direct, natural Spanish; explain decisions in terms clients understand, not tool jargon.
- Logo: the geometric M symbol (SVGs in `/Volumes/Workspace/Estudio/Clientes/Mauricio Correa/Brand/`).
- Palette (binding): CM-CREAM #F8F3EA, CM-TURQUOISE #00AEAE, CM-ORANGE #FF6B30, CM-RED #EB3D40 (occasional), CM-GUNMETAL #1D2730. On this site: near-white surface, gunmetal text, orange as the only accent, cream for visible surfaces, deep turquoise for keyboard focus.
- Type: Geist for everything (binding).
- Visual language of the site (2026-12-23): clean, professional, elegant, with very soft effects. The constructivist/surreal poster language stays in social content, not here.
- One portrait of Mauricio is allowed (`src/assets/mauricio-correa.webp`), approved on 2026-12-23. No other photos of him.
- Visual references pinned by Mauricio for the redesign: nayem.framer.ai and launchfolio.framer.website.

## Evidence on Hand

- 13 real case studies: 7 with full copy (Project / Challenge / What we built) from maurouix.com (AutoVenz, Encanto Amatista, Daca Trader, Spartan Helmets, Chanell Clean Co, X Sports Helmets, TDB Uniforms); Hacienda Adrenalina, K AZAEL, Importadora Las Carolinas, Indireca and TEN QUIMICA (Hacienda Adrenalina case copy drafted from the live site, pending Mauricio's validation). Spartan and X Sports were built while working at Naikka. Live sites exist for each.
- Project cover images on maurouix.com.
- Obrixor (obrixor.com, formerly Ascend Suite): management platform designed and built by Mauricio alone, with AI (confirmed by him on 2026-12-23); public and on sale. Case copy approved by Mauricio on 2026-12-23.
- Career history, tools and education from his CV (`Docs/CV-Diseno-fuente/cv.html`): 14+ years in digital design, 6+ in web development, 60+ sites, stores and landing pages delivered.
- Mauricio designed and built all 13 projects (confirmed by him on 2026-12-25). He offers chatbots, automation and AI services to clients. In English he works by chat only; calls are in Spanish.
- No testimonials, client counts, or result metrics exist. Never fabricate them. The site does not talk about prices (his decision, 2026-12-25).

## Product Principles

1. The work speaks first: real cases, concrete decisions, live sites.
2. Clarity over spectacle: every effect serves reading order and the next action.
3. The site is proof: craft, speed and accessibility are part of the pitch.
4. One voice end to end: identity, interface and code presented as one practice.

## Accessibility & Inclusion

WCAG 2.2 AA. Full `prefers-reduced-motion` alternative. Text on orange is always gunmetal.
