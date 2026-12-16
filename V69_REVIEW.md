# Waterworks Counter V69

Development build based on V68 (95a94d8). No shortcut change until release.

## Counter examples

- S70-203 returns the listed 2-inch steel OD PVC brass saddle with a 3/4-inch AWWA tap.
- 8 inch C900 brass saddle 1 inch CC displays hinged and two-piece bolted options together.
- 9.05 OD C900 FC202 saddle 1 inch CC returns the catalog-derived code with a verification reminder.
- What pipe is 9.05 inches OD? returns reference possibilities only. Actual material, OD and application must be checked.

## Evidence and limits

[Ford Section AA](https://assets.fordmeterbox.com/pricebook/aa/Tapping-Sleeve-Brass-Saddle-Price-Book.pdf), February 2026, AA-12 and AA-13. The 115 S70, S71, S90, S91, S902 and S912 numbers are an explicit subset for 2 through 8 inch mains. S71-307 exists in this list but S70-307 does not. The 10 and 12 inch entries including multi-series listings are outside this brass index. Missing matches require review. Catalog listing does not imply local stock or domestic compliance.

The supplied Ford numbering and pipe OD charts inform decoding and reverse reference. Reverse matches use exact selected values for common pipe families through 12 inches, plus copper through 2 inches. No tolerance matching or automatic saddle selection by OD alone. Main material and nominal size matter. The new measured-OD FC202 shortcut requires explicit C900 and an exact reference diameter for 4, 6, 8, 10 or 12 inch mains. It reuses the V68 evidence checks. Other saddle families have not been comprehensively revalidated.

## Verification

Run npm ci and npm test under Node 24. All 384 Node tests passed, including 45 new tests. The loop checks that all 115 indexed numbers return a result without missing fields. It does not independently prove catalog accuracy. The existing verifier also passed. Run node tests/counter-bench.cjs index.html for the old benchmark. Both V68 and V69 returned 14 of 15 expected text matches. Phone microphone, mobile layout and live deployment were not tested. The separate historical smoke suite is outside npm test and had five known failures on V68.
