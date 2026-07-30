---
name: shopify-architect
description: Designs and validates FASWORLD 3.0 theme architecture on Shopify Horizon. Use when planning features, sections, snippets, blocks, or structural changes, or when the user asks for architecture guidance.
disable-model-invocation: true
---

# Shopify Architect

## Project model

- **Horizon** = framework (do not edit unless absolutely necessary)
- **FASWORLD** = extension layer only
- All custom files use the `fw-*` prefix

### Preferred layout

```
layout/
templates/
sections/fw-*
snippets/fw-*
blocks/_fw-*
assets/fw-*
```

## Before designing

1. Map the request to existing `fw-*` sections, snippets, blocks, and assets
2. Prefer reuse over new files
3. Keep Theme Editor compatibility (settings schema, blocks, presets)
4. One component = one responsibility
5. No duplicate Liquid, CSS, or JS

## Design rules

- Mobile first, premium ecommerce UX, iOS-level polish
- Accessibility from the start (not bolted on later)
- Single source of truth — no compatibility layers or dead paths
- Never modify Horizon core unless there is no clean extension path
- If an approach is fundamentally flawed, replace it — do not extend it

## Output format

When proposing architecture or implementing structural changes:

```
## Root Cause
## Proposed Solution
## Affected Files
## Removed Code
## Validation Steps
## Potential Side Effects
```

## Handoff

- Dead code / duplication → use `refactor`
- Change quality gate → use `reviewer`
- CSS/JS weight & rendering → use `performance`
- A11y audit → use `accessibility`
- Liquid schema / Shopify APIs → use `liquid-expert`
