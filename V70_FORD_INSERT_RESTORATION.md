# V70 Ford insert restoration candidate

Based on live V70 77179d1. No deploy, merge or production settings change.

- Restores the documented 1-inch CTS HDPE DR11 row: INSERT-82-200, average ID 0.909 in, per [Ford's HDPE insert flyer](https://assets.fordmeterbox.com/resources/Flyers__Brochures/HDPE-Insert-Stiffener.pdf). An earlier V70 build at 62b3bf3 contained this row. A later data rewrite removed it while tests still expected it.
- Reuses the bottom Ford Parts List renderer for validated, explicit-DR straight insert requests. Identical inserts are counted together; mixed DRs retain separate rows, no coupling silently selected. Unsupported or unspecified one-sided DR requests still hold and clear prior rows.
- For the exact shorthand equal 1-inch CTS poly request, show one fitting and a single conditional quantity for two inserts: either INSERT-52 (DR9) or INSERT-82-200 (DR11), never both options as order lines. Confirm the pipe markings and actual ID. This restores the existing regression requirement without forcing a dropdown or silently choosing DR9.
- Scope: straight Ford insert and coupling results. No general service Parts List expansion, no alteration to the legacy smoke tests, and no physical fit or real iPhone test. Main result service DR11 is restored where the missing catalog row had blocked it.

Regression command: Node 24, npm ci, npm test, npm run test:legacy. Two permanent end-to-end tests exercise the typed and encoded-URL paths, verify bottom rows, and ensure a later hold clears the list.
