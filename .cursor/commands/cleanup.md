Remove all obsolete files, assets, snippets, CSS, JS, and settings related to the selected implementation.

## Scope

- Target: the selected / @-mentioned implementation, or text after this command.
- FASWORLD `fw-*` layer only unless a Horizon leftover is proven obsolete and safe to remove.

## Process

1. Inventory everything tied to the implementation (Liquid, schema settings/blocks, assets, references in templates/sections/snippets).
2. Trace references with search before deleting anything.
3. Delete obsolete files and remove dead settings/CSS/JS — no commented-out leftovers.
4. Use the `refactor` subagent / `refactor` skill; do not leave orphan references.
5. Confirm Theme Editor and related storefront surfaces still work.

## Rules

- No compatibility shims or empty stub files.
- No duplicate “safe copy” assets left behind.
- Prefer complete removal over deprecation flags.

## Output

### Root Cause
Why the obsolete pieces exist / what replaced them.

### Removed Code
Exact files, settings, CSS, JS, snippets removed.

### Affected Files
Any remaining files updated to drop references.

### Validation Steps
### Potential Side Effects
