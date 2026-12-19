# Claude Code Instructions

## Project Context

This is a Next.js App Router project using React, TypeScript, and Tailwind CSS 4. Read `spec.md` for the current product scope and `decisions.md` for recorded design and architecture decisions.

## Working Rules

- Make focused changes that fit existing patterns; avoid unrelated refactors.
- Preserve type safety and run `npm run build` after code changes.
- Keep dependencies and lockfile synchronized when changing packages.
- Do not reintroduce Sanity, Prisma, Stripe, authentication, or database integrations unless explicitly requested.
- Do not commit credentials or expose environment-file values.
- Prefer existing components and Tailwind utilities over adding new abstractions.
- Use the gunmetal green palette for UI work: `#1f282c`, `#293339`, `#777648`, and `#4f5d53`.
- Maintain responsive layouts, accessible labels, keyboard interaction, and sufficient color contrast.
