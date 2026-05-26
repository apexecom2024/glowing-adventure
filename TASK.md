# Rebrand Report: Suna/Kortix → Eburon AI / Eburon Hub

**Date:** 2026-05-26
**Status:** ✅ Complete (Phases 1-3)

## Summary

All user-facing branding has been replaced. The application now presents as **Eburon AI** (company) / **Eburon Hub** (product) with **Beatrice** (assistant).

## What Changed

### Phase 1: Visible Rebrand ✅

- **Brand config files created:** `apps/web/src/config/brand.ts` and `apps/api/src/config/brand.ts` — central sources of truth for all brand strings
- **Landing pages** — hero text, install commands, metadata, FAQ
- **Auth pages** — sign-in, callback, activate trial, OAuth authorize
- **Dashboard** — sidebar, header, settings page titles
- **Metadata/SEO** — layout.tsx title/description/OG/twitter tags, JSON-LD structured data
- **Translations** — all 8 locale files (en, de, es, fr, it, ja, pt, zh)
- **Email templates** — team invites, provisioning emails, Stripe checkout descriptions
- **API responses** — error messages, admin page titles, health check status
- **Instance management** — member panels, settings dialogs, SSH setup
- **Shared conversations** — layout, mobile app banner, share viewer
- **Docs/templates** — page titles, descriptions
- All `alt="Kortix"` and `title="Kortix"` references → `alt="Eburon Hub"`
- All `support@kortix.ai` / `hey@kortix.com` → `support@eburon.ai` / `hey@eburon.ai`
- All `kortix.com` URLs → `eburon.ai`
- All `kortix://` deep link schemes → `eburon://`

### Phase 2: Assets ✅

- SVG brand assets updated (wordmark, logomark, Basic/Advanced variants)
- Created simple Eburon favicon SVG and banner SVG
- All SVG files now use `currentColor` for theme compatibility
- Brandmark effect SVGs updated

### Phase 3: Brand Config ✅

- `apps/web/src/config/brand.ts` — web frontend brand config
- `apps/api/src/config/brand.ts` — API-side brand config

### Post-Phase-1 Cleanup (2026-05-26)

- **Footer copyright** — `simple-footer.tsx` `© {currentYear} Kortix` → `© {currentYear} Eburon AI`
- **Footer links** — `status.kortix.com` → `status.eburon.ai`, `github.com/kortix-ai/suna` → `github.com/eburon-ai/hub`, `x.com/kortix` → `x.com/eburon_ai`
- **Navbar** — `aria-label="Launch Kortix"` → `"Launch Eburon Hub"`, `PowerButton` default label `'Launch Kortix'` → `'Launch Eburon Hub'`
- **Country error page** — "Kortix is currently unavailable" → "Eburon Hub is currently unavailable"
- **Credits help page** — 5 user-facing "Kortix" → "Eburon Hub" references
- **Templates metadata** — `'AI Worker Template | Kortix'` → `'AI Worker Template | Eburon Hub'`
- **Verified rendering** — browse tool confirms all landing page text, footer, CTAs show correct Eburon branding

## What Was Intentionally Left Unchanged

- **Internal package names** (`@kortix/shared`, `@kortix/db`, `@kortix/agent-tunnel`) — Phase 4
- **Database schema names** (`kortix` schemas) — Phase 4
- **Docker image names** (`kortix/computer`, `kortix-sandbox`) — Phase 4
- **Environment variable names** (`KORTIX_*`, `NEXT_PUBLIC_*`) — Phase 4
- **Component/function names** (`KortixLogo`, `KortixLoader`, `useKortixComputerStore`) — would break imports
- **CSS class names** (`kortix-markdown`, `kortix-spin`) — would break styling
- **Import paths** — would break the build
- **Legal page** — "Kortix AI Corp" refers to a registered legal entity
- **Internal code comments** describing architecture — not user-facing
- **Console error prefixes** (`[Kortix Global Error]`, `[Kortix Dashboard Error]`) — internal logging only
- **User-agent header check** (`KortixDesktop`) — desktop client identifier, functional
- **API header names** (`X-Kortix-Install-Source`) — internal, would break integration
- **Store/feature comments** (`Kortix Master`, `Kortix branded sound pack`, `Kortix theme`) — Phase 4

## Phase 4 (Future)

For a deeper rebrand, rename:
- Package names (`@kortix/*` → `@eburon/*`)
- Database schemas (`kortix` → `eburon`)
- Docker images (`kortix/computer` → `eburon/computer`)
- Env var prefixes (`KORTIX_*` → `EBURON_*`)
- GitHub org references
- File/component names (KortixLogo → EburonLogo)
