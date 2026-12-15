# Waterworks Counter
Mobile-first Ford brass counter assistant.

Current MVP recognizes corp stops, curb stops and couplers plus common Ford connection/size codes. It accepts a request through the web UI or the `?q=` URL parameter so an iPhone Shortcut can pass dictated text into the app.

Important: current dataset contains coding logic, not a complete verified Ford catalog. Exact catalog numbers should not be represented as verified until official catalog data is loaded.

## Local tests

Use Node 24, run `npm ci --ignore-scripts`, then `npm test`. See [V67 R1 candidate review](V67_R1.md) for the change log, test results, and limitations.

For the V67 readiness branch, run `npm run test:legacy` from a clone with history to compare the original smoke page against V66. See [release-readiness report](V67_RELEASE_READINESS.md) for the version test process, evidence, and remaining gates.
