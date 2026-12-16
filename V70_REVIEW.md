# Waterworks Counter V70 review

Branch candidate based on 14ad049. Production approval pending. Includes the MJ changes and test file from dot/v69-mj-wording, reviewed against the V69 source. No change to the live shortcut.

## Counter test card

- Three 6 inch MJ caps for C900 with EBAA, bolts and gaskets — check the pipe, caps, three standard gasket candidates, 18 bolt sets and three 2006PV candidates in that order.
- 6 inch MJ 90, ductile iron both ends, no restraints, bolts and gaskets — two standard gasket candidates and 12 bolt sets without restraints.
- 1 inch CTS poly DR11 by 1 inch CTS poly DR11 with stiffeners — C44-44-NL candidate and two INSERT-82-200 for the matching HDPE dimensions.
- 3/4 inch IPS poly DR9 by 3/4 inch IPS poly DR11 with stiffeners — INSERT-71 on the DR9 end and INSERT-52 on the DR11 end. Coupling selection stays open.
- Decode S70-204 — steel OD PVC, 2 inch main, 1 inch CC.
- 8 inch C900 main FC202 saddle 1 inch IPT tap 1 inch CTS poly DR11 service Ballcorp CTS pack joint through Minneapolis curb stop CTS pack joint both ends all connections equal — check the main, tap, service, stops and two inserts on the service span only. Remove the tap size to test a partial answer.

## Evidence and limits

[Ford HDPE insert flyer](https://assets.fordmeterbox.com/resources/Flyers__Brochures/HDPE-Insert-Stiffener.pdf) and [Section A](https://assets.fordmeterbox.com/pricebook/a/Corporation-Stop-Price-Book.pdf) provide the insert references. Verify actual ID and pipe manufacturer's requirements. Matching nominal diameter alone does not establish joint compatibility. The CTS HDPE DR table is limited to 3/4 and 1 inch DR9 or DR11. Plain CTS uses the earlier separate ID review. No new evidence for other tubing or universal approved joint combinations.

Straight poly pairs accept explicit per-end DRs. Unsupported sizes, joint styles, conflicts and mixed families may require review. The new service path covers selected C900 and DI requests with saddle through curb stop. DI saddle models, PVC and IPS stop configurations and other unconfirmed variants require review. Existing copper builder remains available. No general multi-fitting order parser. MJ gasket counts retain V69 allocation safeguards. All part numbers, dimensions, local requirements and supplied accessories require review before an order.

## Checks

Run npm ci then npm test under Node 24. The verifier passed and all 522 Node tests passed including 56 V70 checks. The new cases use button and encoded URL input. Run node tests/counter-bench.cjs index.html for 14/15 text matches, unchanged from V69. The older separate smoke suite is outside this count. No physical phone, microphone or field validation. These checks are software behavior tests and do not establish product accuracy.
