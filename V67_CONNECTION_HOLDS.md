# V67 connection-holds candidate

Base: V67 readiness, `cf44241d40ecceb7ad3865514507f8a0f756af10`. Review branch only. Keep V66 live.

## What changed

- The Ford quick lookup, Shortcut URL and guided builder now stop when the request specifies reclaimed/recycled water, a nonpotable designation, a tee-head adapter, tracer-wire terminal, a check valve or backflow requirement, or a locking handle/lock-wing variant. A plain corporation or curb stop is not offered as an equivalent. This is a manual-review gate, not new catalog coverage.
- Quick Joint, Grip Joint and Ultra-Tite requests no longer proceed to a standard Pack Joint choice in the guided flow or service-span lookup. Explicit Type L-or-M copper is held instead of treating the whole request as supported CTS.
- Exact reclaimed-water Ford identifiers and exact identifiers mixed with job descriptions are held for exact catalog lookup if not indexed. Ordinary CC-to-CTS Pack Joint behavior remains covered. No Ford part numbers were added or changed.

Ford documents distinct reclaimed-water markings, compression joint variants, tee-head adapters, tracer-wire terminals and copper tubing limits in its [Corporation Stop Product Guide](https://assets.fordmeterbox.com/resources/Flyers__Brochures/Ford-Product-Guide.pdf#page=4) and [Section A](https://assets.fordmeterbox.com/pricebook/a/Corporation-Stop-Price-Book.pdf#page=4). The check-valve, locking and backflow holds do not assert any exact SKU or approved configuration.

## Verification

Use Node 24, `npm ci --ignore-scripts --no-audit --no-fund`, `npm test`, then `npm run test:legacy` from a full clone.

- New checks: 41, including normal Pack Joint controls. Before the fix, 32 checks failed on the readiness parent. They cover the URL, Find Part, both Ford builder entry points, or the service-span path as relevant.
- Candidate: all 272 TAP checks and the original Node suite pass. The raw legacy smoke comparator remains 3/8 on both V66 and this candidate with identical known failures. No legacy assertions were edited.
- No microphone, actual iPhone Shortcut, field fitment, availability, or manufacturer compliance signoff. Catalog confirmation and a fresh review of this branch are still required. No merge, release, deployment, GitHub setting or production change.
