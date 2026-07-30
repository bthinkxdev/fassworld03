---
name: liquid-expert
description: Implements Shopify Liquid, section schema, and theme APIs correctly for FASWORLD. Use when writing or debugging Liquid, section/block schema, metafields, cart/product APIs, or Theme Editor settings.
disable-model-invocation: true
---

# Liquid Expert

## Scope

Shopify-specific Liquid, section/block schema, theme app-extension patterns, and storefront APIs — within the FASWORLD `fw-*` layer on Horizon.

## Conventions

- Custom sections: `sections/fw-*.liquid`
- Custom snippets: `snippets/fw-*.liquid`
- Custom blocks: `blocks/_fw-*.liquid`
- Custom assets: `assets/fw-*.{css,js}`
- Prefer `{% render %}` for snippets; pass only needed variables
- Keep logic in the owning section/snippet — no duplicate Liquid across files

## Schema & Theme Editor

- Settings and blocks must remain editor-safe
- Use clear `label`s, sensible `default`s, and valid `type`s
- Presets should reflect real merchant setup
- Removing a setting requires a migration path or acceptance of reset

## Liquid practice

- Guard empty objects (`product`, `collection`, `block.settings.*`)
- Use translation-ready strings via locales where UI copy is involved
- Prefer Shopify filters (`image_url`, `money`, etc.) over custom formatting
- Avoid N+1 style section patterns; paginate/limit loops
- Do not invent APIs — use documented Liquid objects and Ajax Cart / Section Rendering APIs

## Rules

- Never edit Horizon Liquid unless there is no clean `fw-*` extension path
- No duplicate snippets “just for one template”
- No dead schema settings or unused captures
- Performance and a11y are part of Liquid correctness (image sizes, labels, headings)

## Output format

```
## Root Cause
## Proposed Solution
## Affected Files
## Removed Code
## Validation Steps
## Potential Side Effects
```

Validate: Theme Editor (settings + blocks), relevant templates, and empty/edge states (no product, sold out, empty cart).
