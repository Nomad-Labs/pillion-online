# Project memory

## Product intent & audience

- Landing page for **Pillion**, a free ride-sharing app launching soon.
- Single Next.js page with hero, informational sections, notify CTA, contact footer, and email-notification popup with a floating toggle.
- Audience: potential early users signing up for launch email notifications.

## Brand personality & voice

- Warm, inviting, journey-oriented tone.
- Emphasis on accessibility/community ("a seat for everyone" concept, though that specific block was removed).

## Visual design & UX direction

- Primary color: warm gold `#F9C935` (golden amber), centralized in `lib/colors.ts`.
- Text on gold surfaces uses dark warm-ink color for contrast/readability (buttons, nav logo, CTA, floating bell).
- Hero: clean, visual, single-column centered layout on soft warm background with a gentle gold gradient wash.
- Route-map motif: faint dotted route line with two endpoint markers spanning the hero.
- Removed the "A seat for everyone" card block from hero per user request.
- UI stack: Tailwind classes, shadcn/ui components, lucide-react icons — no extra UI/icon packages.
- Icons/logos sourced from lucide-react.

## Decisions, constraints & rationale

- Framework: Next.js with JSX + Tailwind + shadcn/ui + React hooks + Lucide.
- Components using `useState`/`useEffect` must include `"use client"` directive.
- Avoid hydration mismatch: prevent extra server-rendered `class`/`style` attributes warnings.
- All theme colors maintained in a centralized `lib/colors.ts` file for easy tweaking.
- Production-quality, non-cookie-cutter design is expected.
- Build verified passing after redesign.

## Open questions & assumptions

- Exact launch date and notify-form copy may still evolve.
- Additional sections or content blocks may be requested beyond current hero/details/facts/notify/footer.
- Email capture backend/integration details not yet defined.