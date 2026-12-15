# V67 mixed-end MJ allocation follow-up

Development candidate only, based on c9390bad7ac5695a86209b84eb3fad518d246eab. V66 remains live.

The preliminary MJ parser previously treated the word “remaining” as one IPS end, even if a tee request explicitly said “remaining two ends.” It also emitted a split using zero IPS ends in some contradictory mixed requests. The candidate respects an explicit count after “remaining”; a bare “remaining” or a split that assigns zero ends to one of the two named OD systems leaves gasket types unallocated. Neither a catalog number nor an installation specification is inferred. Existing typed single-material and explicit mixed cases remain covered.

The [EBAA IPS package label](https://ebaa.com/documents/product-package-labels/pdf/2008PTCDSS16.Box_Label.2020-01_Y.pdf#page=1) illustrates why distinguishing the pipe OD systems and verifying gaskets matters. It is not a universal gasket selection rule, and no specific part or package was added.

Node 24, locked npm ci, npm test: existing Node harness and 286 TAP checks passed; 14 cases added across Find Part and Shortcut-style URL, eight failing executions on the parent. Legacy comparison: unchanged 3/8 (same five previously classified failures). No field fitment, actual iPhone dictation, or release approval asserted.
