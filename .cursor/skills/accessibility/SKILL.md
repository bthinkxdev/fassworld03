---
name: accessibility
description: Audits and improves accessibility for FASWORLD theme UX. Use when reviewing focus, keyboard, ARIA, contrast, or screen-reader support, or when the user asks for an a11y audit.
disable-model-invocation: true
---

# Accessibility

## Goals

Premium ecommerce UX that works with keyboard, screen readers, and touch — WCAG-minded, not checkbox theater.

## Audit targets

1. **Keyboard** — all interactive controls reachable; visible focus; no keyboard traps
2. **Semantics** — correct headings, landmarks, lists, buttons vs links
3. **Names** — accessible names for icons/controls; labeled form fields
4. **ARIA** — only when native HTML is insufficient; roles/states kept in sync
5. **Motion** — respect `prefers-reduced-motion`
6. **Contrast & zoom** — text and UI remain usable at 200% zoom
7. **Cart / PDP / drawers** — focus management on open/close; ` Esc` where expected

## Rules

- Prefer native HTML over ARIA
- Fix the component — do not patch with off-screen duplicate controls
- Keep changes inside `fw-*`; reuse shared patterns
- Mobile-first: tap targets and order must work on small screens

## Output format

```
## Root Cause
## Proposed Solution
## Affected Files
## Removed Code
## Validation Steps
## Potential Side Effects
```

Validate: keyboard-only pass, screen-reader smoke (name/role/state), and Theme Editor preview of affected sections.
