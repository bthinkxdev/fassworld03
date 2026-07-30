---
name: refactor
description: Removes dead code, duplicates, and technical debt in FASWORLD theme files. Use when cleaning Liquid, CSS, JS, or assets, or when the user asks to refactor, dedupe, or remove obsolete code.
disable-model-invocation: true
---

# Refactor

## Goal

Leave the codebase cleaner: one responsibility per component, no dead paths, single source of truth.

## Scope

Only FASWORLD extension files (`fw-*`). Do not refactor Horizon core unless required for a proven blocker.

## Workflow

1. **Identify** duplicates, unused snippets/assets, orphan settings, dead CSS/JS
2. **Trace** all references (Liquid `render`/`section`, asset tags, JS imports, schema)
3. **Consolidate** into one canonical implementation
4. **Delete** obsolete files, settings, and assets — no leftover stubs
5. **Verify** Theme Editor settings and storefront behavior still work

## Rules

- No patching, overriding, or compatibility shims
- No duplicate Liquid, CSS, or JS
- No dead assets or unused schema settings
- Prefer deletion over commenting-out
- Preserve Theme Editor compatibility when removing settings (migrate values if needed)

## Output format

```
## Root Cause
## Proposed Solution
## Affected Files
## Removed Code
## Validation Steps
## Potential Side Effects
```
