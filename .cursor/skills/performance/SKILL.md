---
name: performance
description: Optimizes FASWORLD theme CSS, JS, and rendering performance. Use when fixing slow pages, heavy sections, CLS/LCP issues, or when the user asks to optimize assets or load performance.
disable-model-invocation: true
---

# Performance

## Goals

Faster first paint, less main-thread work, stable layout — without duplicate assets or Horizon hacks.

## Investigate first

1. What ships on the critical path (CSS/JS per template)?
2. Unused or duplicate `fw-*` assets?
3. Liquid that forces large payloads (unpaginated loops, oversized images)?
4. Layout shift sources (missing dimensions, late-injected UI)?

## Optimize

- **CSS**: one source of truth; avoid unused rules; prefer existing design tokens/patterns
- **JS**: load only where needed; defer non-critical; no duplicate listeners/utilities
- **Images**: responsive `image_url` / `image_tag`; correct sizes; lazy-load below fold
- **DOM**: shallow structure; avoid expensive selectors and forced reflow
- **Sections**: don’t load section-only assets globally

## Rules

- Fix root cause — do not add override CSS/JS to “paper over” weight
- No dead or duplicate assets after the change
- Keep Theme Editor and interaction behavior intact
- Mobile first: constrain work on small viewports first

## Output format

```
## Root Cause
## Proposed Solution
## Affected Files
## Removed Code
## Validation Steps
## Potential Side Effects
```

Validate: LCP/CLS-sensitive views (home, collection, PDP), network waterfall, and Theme Editor preview.
