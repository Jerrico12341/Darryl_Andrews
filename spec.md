# Project Specification

## Overview

A responsive, single-page personal portfolio for Darryl Andrews, a frontend
developer apprentice with a maintenance, supply, and logistics background.
The visual direction is inspired by motorcycles and mechanical field notes.

## Portfolio content

- Professional introduction and career highlights.
- Technical skills: languages, frameworks and AI tools, systems, and core
  competencies.
- Projects listed on the résumé.
- Downloadable résumé PDF.
- Chronological work experience based on the provided résumé.
- Certifications, training, education, and military awards.
- A contact section for frontend apprenticeship opportunities.
- Original motorcycle vector artwork; no third-party imagery required.

## Experience and motion

- Use IntersectionObserver-based reveals for page sections and content.
- Respect `prefers-reduced-motion`; content remains visible without animation
  when reduced motion is requested or observation is unavailable.
- Keep keyboard navigation, visible focus states, and mobile navigation usable.

## Technical requirements

- Node.js 20 or newer.
- Next.js 16, React 19, and TypeScript.
- Tailwind CSS 4.
- `npm run build` must complete successfully.

## Design direction

Use the gunmetal green palette:

- Charcoal-slate backgrounds: `#1f282c` and `#293339`.
- Muted industrial olive-green accents: `#777648` and `#4f5d53`.
- Maintain readable contrast for text, controls, and focus states.
- Keep the layout responsive and the content grounded in the résumé.

## Out of scope

AI writing tools, authentication, databases/ORMs, CMS integrations, payment
processing, and fabricated software projects are not part of this portfolio.
