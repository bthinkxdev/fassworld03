Refactor the selected implementation following all engineering principles.

## Scope

- Target: the selected / @-mentioned implementation, or text after this command.
- Stay within the FASWORLD `fw-*` layer. Do not expand into unrelated redesigns.

## Engineering principles

- Identify root cause before changing code.
- No temporary fixes, patches, hacks, workarounds, or compatibility layers.
- No duplicate code, dead code, or technical debt.
- One component = one responsibility.
- Reuse existing `fw-*` components where appropriate.
- Single source of truth.
- If the implementation is fundamentally flawed, replace it — do not extend it.
- Remove obsolete files, assets, settings, CSS, JS, and snippets as part of the refactor.
- Preserve Theme Editor compatibility.

## Process

1. Map current structure and all references before editing.
2. Prefer the `refactor` subagent / `refactor` skill for planning and execution.
3. Use `shopify-architect` if ownership or file placement is unclear.
4. Consolidate duplicates, then delete obsolete paths completely.

## Output

### Root Cause
### Proposed Solution
### Affected Files
### Removed Code
### Validation Steps
### Potential Side Effects

Then implement the refactor unless the user asked for a plan only.
