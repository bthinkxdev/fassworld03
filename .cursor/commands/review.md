Review all modified files and identify:
- dead code
- duplicate code
- regressions
- performance issues
- architectural issues

## Scope

- Prefer `git status` + `git diff` (staged and unstaged) as the change set.
- If the user attached or selected files, include those too.
- Anything after this command is additional context — apply it.

## Constraints (FASWORLD 3.0)

- Horizon = framework; FASWORLD = `fw-*` extension only.
- Flag Horizon edits unless clearly necessary.
- Theme Editor compatibility, mobile-first, and a11y matter.

## Process

1. Inspect the full change set — not just the latest snippet.
2. Use the `reviewer` subagent when the diff is large or cross-cutting.
3. Apply `shopify-architect`, `performance`, and `accessibility` skills where relevant.
4. Do not implement fixes unless the user explicitly asks.

## Output

### Critical (must fix)
### Warnings (should fix)
### Suggestions (consider)

For each finding: file/location, why it matters, concrete fix guidance.

End with verdict: **Approve**, **Approve with changes**, or **Request changes**.
