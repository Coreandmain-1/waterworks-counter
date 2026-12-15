# Waterworks Counter V67 release-readiness report

**Recommendation: keep V66 in production.** The follow-up is a development candidate for fresh review, not a release-approval request. No changes to production, Pages, branch protection, or automatic deployment settings were made.

- Production baseline: `main` at `0e7cbb9b8e38b873691de6348eac6a69ae2f4721` (V66).
- Independently reviewed R1 baseline as identified by Steve: `dot/v67-r1` at `6ae0c1491c1d30e571f0afe3beb7fd51c2f1e738`, kept intact. The public PR and commit-comment views I could access did not expose a review transcript. This report addresses the follow-up checklist Steve supplied, not unobserved comments.
- Follow-up: `dot/v67-readiness`, directly based on R1. The new diff needs its own review. GitHub's `github-pages` deployment environment has an explicit `main`-only rule; there is no added Actions workflow.

## Five legacy smoke failures

The original ASSEMBLY-51 smoke page was left byte-identical. It remains **3/8 on V66 and 3/8 on this candidate**, with the same failure descriptions. New semantic regression cases assert the actual requirements rather than changing old wording just to turn the page green.

| Legacy case | Observed on V66 and candidate | Classification and maintained assertion |
| --- | --- | --- |
| 8-inch MJ tee | One tee, 3 ends, 18 bolt/nut sets, 3 provisional standard gaskets and EBAA 2008PV candidate | Obsolete selector. Joining cell text destroys the boundaries the old numeric assertion relies on. New check reads the actual quantity cells. |
| Dictated M8 inch MJT | Same preliminary output as typed tee | Same assertion problem. New check verifies the dictated text routes to the same tee, quantities and candidate. It is not a microphone test. |
| 8-inch tee plus elbow | Explicit one-shape-at-a-time clarification and no BOM | Real unsupported workflow, not a discovered arithmetic error. Keep the hold and assert that no combined count or BOM appears. Do not restore the legacy expectation of 30 bolt sets without a per-joint model. |
| 6-inch Star Pipe elbow | One 90° elbow, 2 ends, 12 bolt/nut sets and PVC4006G2DD restraint-only candidate | Obsolete literal and row selector. The angle appears between “MJ” and “elbow.” New check asserts the annotated shape, exact quantity cells and restraint candidate, not package inclusion. |
| 8-inch Star Pipe IPS | IPS PVC series candidate, exact IPS code withheld, explicit instruction not to substitute C900 | Obsolete uppercase “NOT” assertion. New check requires the no-substitute warning and verifies that the C900-specific number is absent. |

All hardware outputs above are app behavior, not independent approval of quantities for a real installation. Manufacturer hardware and package verification remains a separate gate.

## Ford evidence and no-substitution changes

- One evidence check is used for the FC101/FC202/C900 generated index, quick lookup, guided build, and service-span checklist. I audited all 100 previously generated combinations in the existing size scope (4, 6, 8, 10 and 12 inches; CC/IP; five tap sizes). Across the two descriptive entry points and exact-number search, **78 remain catalog-derived candidates and 22 hold**, without switching series or tap. The matrix is not proof of inventory, pressure or project compatibility.
- **6-inch C900 FC101 with 1¼, 1½ or 2-inch taps:** Ford AA-29 explicitly excludes them; six CC/IP combinations hold. **4- and 8-inch FC101 with a 1¼-inch tap:** the tap-code note calls for factory availability confirmation; four hold. **10- and 12-inch FC101 with larger taps:** current table/price-book evidence does not establish the exact combination; 12 hold. An unselected family will not silently become FC202 to make an invalid FC101 combination work.
- Unknown Ford saddle OD codes, suffixes and in-scope corporation stop numbers hold. An exact SKU plus a job description must be checked separately rather than interpreted as an invitation to choose a different SKU. Unsupported explicit saddle thread requests hold. R1’s F1000-32-NL and F1100-45-NL source-review holds remain. No new Ford SKUs were added.
- A held saddle blocks parts in a dependent guided or service-span assembly. It does not prohibit a separate standalone catalog inquiry. Allowed generated numbers are marked **catalog-derived** and need exact variant and availability review, not labeled individually manufacturer-verified.

Sources: [Ford AA catalog pp. 29–31](https://assets.fordmeterbox.com/catalog/aa/Tapping-Sleeve-Brass-Saddle-Catalog.pdf#page=29), [Ford AA price book](https://assets.fordmeterbox.com/pricebook/aa/Tapping-Sleeve-Brass-Saddle-Price-Book.pdf), [Ford A catalog](https://assets.fordmeterbox.com/catalog/a/Corporation-Stop-Catalog.pdf#page=9), [Ford A price book](https://assets.fordmeterbox.com/pricebook/a/Corporation-Stop-Price-Book.pdf#page=4), and [Star Pipe Series 4000](https://www.starpipeproducts.com/product/pvc-stargrip-series-4000/).

## Reproducible version test process

From a fresh clone with history, check out the exact proposed commit. Record `git rev-parse HEAD`, `git status --porcelain`, Node and npm versions, output of each test command, and published V66 commit before requesting approval. With Node 24:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run test:legacy -- 0e7cbb9b8e38b873691de6348eac6a69ae2f4721
git diff --check
```

- Clean clone at pinned R1, initially no node_modules and no working-tree changes: Node 24.24.0, frozen lockfile, original suite plus **113/113** new R1 cases. The checkout was still clean after running.
- Follow-up: original Node suite passed (73 original lookups, confirmation/clearing checks and 7 additional cases); **231/231** TAP cases passed (113 existing R1 + 118 readiness cases). The initial readiness test run against unmodified R1 passed 84 and failed 34, demonstrating that the checks rejected actual pre-fix behaviors. A named matrix case checks its quick URL, Find Part, and exact-number results.
- The legacy comparator executes the unmodified smoke page locally and returns nonzero for new or changed failures. It prints unchanged failures; an unchanged failure is **not** counted as a pass. Use a full clone so the comparison commit is present. Existing and added tests do not deploy, send requests to the live app, or use real customer inputs.
- For every later candidate, run against the exact proposed SHA; repeat from a clean checkout, compare against the current production baseline, and attach test logs to the review. Do not delete, rebaseline, skip or change a test to hide a defect. A requirement change needs evidence and a fresh review.

## Recommended main protection (not enabled)

The public API reported `main` unprotected, no effective rules for `main`, and no repo rulesets at review time. This is distinct from the already active Pages deployment policy. GitHub documents branch protection for public repos on Free.

1. Protect exactly `main` and require a pull request with one approving review from a trusted person who did not author the PR. Require conversation resolution and dismiss stale approvals after code changes. Confirm a second eligible reviewer is available before enforcing the review count.
2. Block force pushes and deletions. Apply the rules to admins and apps too; leave no routine bypass. Keep permissions and credentials separate from the reviewers. Preserve the Pages deployment rule for `main` only.
3. Add a **test-only** GitHub Actions job in a separately reviewed change: Node 24, clean install from the lockfile, maintain both commands above, read-only contents permissions, no deployment permissions or secrets. Use an ordinary `pull_request` workflow, not `pull_request_target`. After it successfully emits a stable, unique check name, require that check from GitHub Actions and require the PR to be current with main. GitHub requires a recent successful check before it can be selected. **Do not require the post-merge Pages deployment job as a pre-merge gate.**
4. Before enabling any setting or merging even a test-only workflow, obtain specific approval. Enabling a workflow or protection rule is not release approval. Avoid a merge queue or signature requirement until the repository owners decide to adopt them.

Sources: [GitHub branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) and [required status check troubleshooting](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks).

## Remaining release gates and limitations

- **Review and deployment:** Fresh independent review of the follow-up diff, agreement on supported scope, explicit publishing authorization, and final approval of protection/CI settings. No hosted required status check has been enabled.
- **End-to-end quality:** Real iPhone Shortcut/dictation, Safari/Chrome UI, keyboard/screen-reader and mobile checks. The browser-facing legacy page was run in jsdom, not on a physical phone or across browsers. Use synthetic inputs and verify recovery after a clarification.
- **Ordering:** This remains a preliminary counter/training tool. Catalog-derived Ford SKUs are not confirmed inventory or exact project specifications. Check OD, pressure, tubing type, tap and joint, stiffener, aliases, origin, AIS/BABA and local approvals against official records. Unknown exact configurations and source discrepancies require manual review; evidence outside the loaded Ford families has not been exhaustively audited.
- **MJ assemblies:** Combined shapes, reducers, mixed materials, model-specific bolt dimensions and package contents need per-joint review or remain unsupported. Do not enable order-ready export based on these tests. Reconcile the legacy HTML page in a separately reviewed test migration, retaining coverage for the unsupported combination.
- **Release verification and recovery:** Keep V66 available as rollback target. If authorized to publish later, verify the deployed bytes match the approved SHA and execute a small live synthetic check. Record the specific release and rollback authority. The V67 candidates do not replace V66 now.
