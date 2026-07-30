Perform a complete audit of the selected feature and provide:
- architecture analysis
- duplicated code
- dead code
- technical debt
- recommendations

## Scope

- Target: the selected / @-mentioned feature, or text after this command.
- Include related `fw-*` sections, snippets, blocks, assets, and schema.

## Process

1. Map the feature end-to-end (templates → sections → snippets/blocks → assets).
2. Check Horizon vs FASWORLD boundaries and namespace compliance.
3. Hunt duplication, dead code/assets, and debt (patches, overrides, leftover settings).
4. Note performance and accessibility risks that affect the feature.
5. Use `shopify-architect`, `liquid-expert`, `performance`, and `accessibility` skills as needed.
6. Do not implement changes unless the user explicitly asks — audit only by default.

## Output

### Architecture analysis
Horizon vs FASWORLD ownership, file map, single-responsibility gaps.

### Duplicated code
### Dead code
### Technical debt
### Recommendations
Ranked: Critical → Should fix → Nice to have. Prefer replace-over-patch guidance.

### Suggested next commands
e.g. `/rootcause`, `/refactor`, `/cleanup` — only where useful.
