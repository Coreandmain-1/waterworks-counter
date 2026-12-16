# V69 review candidate: MJ counter wording

Production baseline: V69 `14ad0495a3ed4de6f3d8edac453abfeb7787794d`. This candidate does not publish or deploy.

- In an MJ assembly, bare “EBAA” now requests a restraint, just as “EBAA restraints” does. A negated EBAA request is held for brand clarification. Existing mixed-material and explicit exclusion rules still apply. No product mapping changed.
- The leading “2 × 6-inch … elbows” pattern now enters the existing fitting-quantity checks instead of the reducing-size gate. This only recognizes a leading count with a nominal-size unit and plural fitting, not when the left number is an indexed MJ size or at least as large as the right number. Singular, reducing, signed/fractional, zero, duplicate quantities and mixed-pipe cases retain safe checks.
- Bolt lengths and fitting SKU verification are unchanged. The targeted acceptance matrix checks geometry/count, restraint model/count, standard gasket count and bolt count. It does not certify the complete manufacturer's purchase SKU, physical fit or an actual iPhone dictation run.

## Reproduction

Use Node 24 and a clean checkout: `npm ci`, `npm test`, `npm run test:legacy`.

The 36-request production matrix was 18 correct, 9 restraint omissions, and 9 avoidable quantity holds. On the candidate these same 36 requests pass through the simulated Shortcut entry and again through Find Part. The focused file is 82/82, compared to 41/82 on the production parent with the same test file. The added guards cover mixed pipe, exclusions and actual reducers as well as a hyphenated-size request.
