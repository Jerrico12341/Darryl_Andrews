# Architecture and Design Decisions

## D-001: Remove CMS, database, and payment integrations

- **Date:** 2026-12-18
- **Decision:** Remove Sanity, Prisma, and Stripe packages, configuration, APIs, and dependent code.
- **Reason:** The project should build and run without those integrations or their environment variables.
- **Consequences:** The integrations and dependent account, content, and checkout flows were removed before the portfolio conversion.

## D-002: Keep pricing presentation static

- **Status:** Superseded by D-004.
- **Date:** 2026-12-18
- **Decision:** Retain local pricing tiers and point plan actions to the support section instead of creating checkout sessions.
- **Reason:** Pricing information remains useful without a payment provider.

## D-003: Use the gunmetal green palette

- **Date:** 2026-12-18
- **Decision:** Use `#1f282c` and `#293339` for charcoal-slate surfaces, with `#777648` and `#4f5d53` as muted industrial olive-green tones.
- **Reason:** This is the preferred visual direction for future UI work.
- **Guidance:** Preserve accessible text contrast and use the palette consistently across backgrounds, accents, and interactive states.

## D-004: Present a single-page professional portfolio

- **Date:** 2026-12-18
- **Decision:** Replace the AI-tool template routes with a single-page portfolio
  based on the provided résumé.
- **Reason:** The site should present the owner's actual maintenance, supply,
  repair, and logistics background rather than unrelated template features.
- **Consequences:** Legacy AI examples, documentation, pricing, blog, and
  content-generation routes are removed from the public site.

## D-005: Use original motorcycle artwork and progressive scroll reveals

- **Date:** 2026-12-18
- **Decision:** Use an original inline motorcycle illustration and
  CSS/IntersectionObserver reveals instead of adding image or animation
  dependencies.
- **Reason:** This provides the requested theme and motion while keeping the
  portfolio lightweight and self-contained.
- **Guidance:** Honor `prefers-reduced-motion` and leave content visible if
  reveal observation is unavailable.

## D-006: Position the portfolio for frontend development

- **Date:** 2027-01-01
- **Decision:** Lead with frontend skills and projects from the updated résumé
  (`public/darryl-andrews-resume.pdf`), presenting maintenance and logistics roles
  as supporting experience.
- **Reason:** The updated résumé targets a frontend developer apprenticeship.
- **Consequences:** The résumé is served from that file, which is the only
  copy; replace it when the résumé changes.
