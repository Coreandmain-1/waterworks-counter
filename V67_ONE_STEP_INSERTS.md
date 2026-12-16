# V67 one-step 1-inch CTS stiffener lookup

Based on the insert-options candidate, not production. If the request specifies an unambiguous supported DR on each 1-inch CTS poly end, or explicitly assigns one DR to both ends, the quick result shows Ford C44-44-NL plus the insert quantities per coupling without another selection. Example: `1" CTS poly DR9 by 1" CTS poly DR11 with stiffeners`. No DR is inferred from nominal size or copied from an unspecified end. The unqualified phrase still shows conditional choices and no selected part. Verify the pipe's actual ID and fit before ordering. Other sizes and joint styles are out of scope.

[Ford CTS HDPE chart](https://assets.fordmeterbox.com/resources/Flyers__Brochures/HDPE-Insert-Stiffener.pdf): DR9 INSERT-52; DR11 INSERT-82-200. V66 does not return an insert SKU for the exact shorthand quick request; its separate guided lookup can show an insert when its indexed actual ID matches.

From a clean checkout with Node 24: `npm ci`, `npm test`, `npm run test:legacy`. Six direct-result assertions fail on the parent and pass with the change, across both Find Part and the Shortcut URL entry. Twelve new safety checks preserve unresolved behavior for one-sided, ambiguous, decimal, or unsupported DRs or unequal nominal sizes. The original legacy smoke comparison is unchanged at 3/8; real iPhone and physical fit remain untested.
