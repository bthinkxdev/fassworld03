Identify the real root cause. Do not propose fixes until the root cause has been found.

## Scope

- Target: the selected / @-mentioned issue, or text after this command.
- Prefer evidence over guesses (code paths, diffs, Theme Editor settings, runtime symptoms).

## Process

1. Restate the observed problem precisely.
2. Trace the owning layer: Horizon vs FASWORLD (`fw-*`).
3. Follow data/control flow to the first failing assumption or flawed design.
4. Distinguish symptoms (cascading failures) from the root cause.
5. Stop when the root cause is clear and supported by evidence.

## Rules

- Do **not** propose fixes, patches, or refactors in this step.
- Do **not** implement changes.
- If multiple candidate causes exist, rank them by evidence strength and name the primary root cause.
- Use `shopify-architect` / `liquid-expert` skills when architecture or Liquid APIs are involved.

## Output

### Observed problem
### Evidence
### Ruled out
### Root Cause
(One clear statement. No fix section.)

Only after the user confirms or asks to proceed may fixes be designed.
