# Waterworks Counter V68 | First response review

Development candidate based on main at 4af125e15bcd. No production deployment.

## Where the extra work came from

- V1–15 focused on fewer lookups. V16 added MJ assemblies. V39–41 expanded Fernco coverage. Going back would lose useful answers. No separate V2 snapshot was identifiable. Three snapshots, including V1 and V6, threw errors in this harness.
- V52–54 introduced more checks, including a Minneapolis curb stop confirmation in V53. A completely specified equal-end request could still require a click.
- V57 and V61 added service and reducing bushing forms. V62–64 routed the direct Ballcorp example into interactive selection. V65 restored that example. V66–67 improved connection and evidence checks. The V67 coupling result withheld insert codes when inside diameter was unknown, even when a separate fit reference would have helped.
- The biggest improvement comes from separating a useful first answer from authorization to order. Keep unresolved choices local to the part affected.

## What changed

The initial answer lists MJ quantities before detail. Ambiguous EA leaves the brand pending. Straight Minneapolis CTS requests and explicit CC reductions can take direct routes. Service requests show identified components with options folded. A fully specified FC202, CC, Ballcorp and Minneapolis equal-size copper example resolves directly. The generic service request still needs choices for exact codes.

For a straight 1-inch CTS poly pair the coupling and conditional insert reference are separate. A matching 0.875-inch inside diameter on the pair brings two INSERT-52 units into the result. Conflicting IDs hold the inserts. See the Ford insert drawing linked in the app. Existing origin and catalog restrictions still apply.

## Test record

Node 24 and jsdom. Run `npm ci`, then `npm test`. All 330 Node tests passed, including 34 new checks across button and URL entry. The separate verifier passed 73 original lookups, confirmation and clearing checks and seven additional cases. No physical iPhone, microphone or visual layout test was completed.

Legacy comparison against the saved V67 HTML gave 3/8 on both. Three MJ checks expect older row or quantity formats, one IPS check expects literal NOT, and a combined tee and elbow remains unsupported. Do not treat those as five new failures or claim the legacy suite passes.

## First-response comparison

Run `node tests/counter-bench.cjs index.html` or pass multiple trusted HTML snapshots in order. Recover each historical snapshot with `git show SHA:index.html` from a full clone. Each file gets a fresh DOM and the same 15 consecutive button requests. Plus means the expected text appeared in the result or fit reference, including collapsed details. Question mark means controls appeared without the target. Minus means no target or controls. Exclamation means a runtime error. These checks measure response content, not ordering accuracy, stock, speed or screen visibility.

V67 scored 7/15 and V68 scored 14/15. Four prompts exercise the same coupling. Excluding those, the counts are 7/11 and 10/11. The only remaining miss is request 13. The app lists materials without presuming the service configuration.

Positions in each row follow the exact requests in [the benchmark](tests/counter-bench.cjs).

1. CTS poly pair, quoted inches
2. CTS poly coupling, one size
3. CTS poly pair with ID first in the diameter phrase
4. Minneapolis curb stop
5. 5614 box
6. Strong Back clay to PVC
7. Regular reducing Fernco
8. DI MJ bend
9. Three MJ 90s with EA
10. MJ tee
11. CC Ballcorp
12. FC202 saddle
13. Main to curb stop, incomplete specifications
14. CC reduction
15. CTS pair with diameter followed by ID

| Revision | Commit | Responses | Hits |
|---|---|---|---:|
| Build Waterworks Counter MVP | [ff31e587](https://github.com/Coreandmain-1/waterworks-counter/commit/ff31e5870b72c28a5f3823248fe8f43e71685627) | `---------------` | 0 |
| Add project documentation | [1754a7b6](https://github.com/Coreandmain-1/waterworks-counter/commit/1754a7b66c0ab8715ed7ac6841f3436e2dfcd849) | `---------------` | 0 |
| Add verified Ford catalog part matching | [6d6b278a](https://github.com/Coreandmain-1/waterworks-counter/commit/6d6b278aa63630c463937aeb04f9ad8ff674b7b7) | `---------------` | 0 |
| Fix exact F1000 voice match for equal-size CC to CTS requests | [9550723e](https://github.com/Coreandmain-1/waterworks-counter/commit/9550723eaec2186a7427a4ff2e1b80a5cdaf1303) | `---------------` | 0 |
| Guarantee exact 1-inch F1000 CC to Pack Joint CTS voice match | [7daa2b7c](https://github.com/Coreandmain-1/waterworks-counter/commit/7daa2b7c73eea5855601af5ebc1d2b790db5d179) | `---------------` | 0 |
| Fix result line breaks on iPhone | [3a8e144f](https://github.com/Coreandmain-1/waterworks-counter/commit/3a8e144f44622f304155dda09acb2c434a71231e) | `---------------` | 0 |
| Prevent incorrect CTS substitution for PVC IPS curb-stop requests | [976a123d](https://github.com/Coreandmain-1/waterworks-counter/commit/976a123d9b8e4874318e947e0af3c30020b75965) | `---------------` | 0 |
| Add verified 1 inch CTS x PVC IPS Ford curb stop B47-444-NL | [27687931](https://github.com/Coreandmain-1/waterworks-counter/commit/2768793181d6b8a13cc1f3a3c05df7946ab9a989) | `---------------` | 0 |
| Normalize spoken inch-and-a-half sizes | [6b38c794](https://github.com/Coreandmain-1/waterworks-counter/commit/6b38c7945575e5aa7bcf6fc243bc767ca529a75a) | `---------------` | 0 |
| Recognize normalized fractional sizes before curb stop wording | [87ddef25](https://github.com/Coreandmain-1/waterworks-counter/commit/87ddef25f4b3f1644362d66e3e85e112616e2d08) | `---------------` | 0 |
| Load Ford catalog core corp curb coupling tables and improve voice par | [1847093a](https://github.com/Coreandmain-1/waterworks-counter/commit/1847093ac89507916242d1037201576a58cf19fd) | `----------+----` | 1 |
| Recognize spoken PE as polyethylene outlet | [f2663341](https://github.com/Coreandmain-1/waterworks-counter/commit/f2663341d5ddc373b0502699fc4d65df2b185f57) | `----------+----` | 1 |
| Fix PE voice regex escaping | [8e02636b](https://github.com/Coreandmain-1/waterworks-counter/commit/8e02636bb45f49d211f44c98fe558c8241f722a4) | `----------+----` | 1 |
| Normalize spoken PE directly to PEP | [8dabd704](https://github.com/Coreandmain-1/waterworks-counter/commit/8dabd7042365444cedab9d7f053bca12c911d96c) | `----------+----` | 1 |
| Use normalized PEP token for PE corporation stop requests | [d4c6c1c8](https://github.com/Coreandmain-1/waterworks-counter/commit/d4c6c1c80c6aa07df1ada55bb2d33e604334ae3d) | `----------+----` | 1 |
| Add Ford FC101 C900 service saddle lookup | [f6a6b6cd](https://github.com/Coreandmain-1/waterworks-counter/commit/f6a6b6cd653f5eaffe1bd74140054d1f1160c425) | `----------+----` | 1 |
| Fix spoken C900 saddle pipe size parsing | [df51d094](https://github.com/Coreandmain-1/waterworks-counter/commit/df51d0949878adc466236fec5f1afcb73e9e4049) | `----------+----` | 1 |
| Make C900 saddle voice parsing order-independent | [ac5e644c](https://github.com/Coreandmain-1/waterworks-counter/commit/ac5e644c37a94a9c87089020e928ee3cbefe1cd0) | `----------+----` | 1 |
| Rewrite saddle parser and add visible build marker | [05436fb7](https://github.com/Coreandmain-1/waterworks-counter/commit/05436fb735e9d5854c17e0be62e6f5f2da197cdf) | `----------+----` | 1 |
| Prevent false Ford curb stop matches for CC/AWWA threads | [a43013e1](https://github.com/Coreandmain-1/waterworks-counter/commit/a43013e1a4d99cc9ef2df772a4caa798c8ec27e2) | `!!!!!!!!!!!!!!!` | 0 |
| Fix JavaScript syntax error preventing voice URL requests from running | [8b62cb70](https://github.com/Coreandmain-1/waterworks-counter/commit/8b62cb708b212d10cce546c85eb52c19dbedc4e7) | `----------+----` | 1 |
| Make dictated URL startup explicit and mark VOICE-6 for cache diagnosi | [688032d8](https://github.com/Coreandmain-1/waterworks-counter/commit/688032d8322d5409fe1c3747948044e8cf2fbfcc) | `----------+----` | 1 |
| Add cautious multi-product service assembly parsing with missing-speci | [91ad19d9](https://github.com/Coreandmain-1/waterworks-counter/commit/91ad19d9eb4849e9b6af2599495a006f884bb9e6) | `!!!!!!!!!!!!!!!` | 0 |
| Fix assembly lookup JavaScript syntax error and bump build marker | [72f903e4](https://github.com/Coreandmain-1/waterworks-counter/commit/72f903e46bdcaf2fec38e7b6131418f7ade13f7b) | `----------+----` | 1 |
| Add cautious assembly candidates and explicit connection questions | [d58bdd06](https://github.com/Coreandmain-1/waterworks-counter/commit/d58bdd061ecf2270934f547a76b3b4efe11b40e1) | `----------+----` | 1 |
| Recognize service size from spoken corporation and curb stop descripti | [ef587ef9](https://github.com/Coreandmain-1/waterworks-counter/commit/ef587ef92da9b83a2a5ff2c022b8a2e676825e87) | `----------+----` | 1 |
| Add preliminary CTS-to-CTS curb stop candidates to assembly results | [123c53b6](https://github.com/Coreandmain-1/waterworks-counter/commit/123c53b6456d3868632ca4709c1cbe0200e133f5) | `!!!!!!!!!!!!!!!` | 0 |
| Fix assembly-6 JavaScript parse error in curb-stop list | [c0761a81](https://github.com/Coreandmain-1/waterworks-counter/commit/c0761a81a5d8282f2eb6d433a80d6b1c5cdad57c) | `----------+----` | 1 |
| Recognize separately sized CTS-to-IPS coupling in service assemblies | [4cd3247c](https://github.com/Coreandmain-1/waterworks-counter/commit/4cd3247c45e2b8a8a2ffb899ef48cbe42bb73119) | `----------+----` | 1 |
| Add bottom-of-screen parts list table for assembly results | [63efcd2a](https://github.com/Coreandmain-1/waterworks-counter/commit/63efcd2ab5961a46b59c80534ebb71fd506dfb4a) | `----------+----` | 1 |
| Fix curb stop CTS both ends recognition scoped to curb stop | [7c8f760f](https://github.com/Coreandmain-1/waterworks-counter/commit/7c8f760fe5418658a89b9c675521a1fffa2fc473) | `----------+----` | 1 |
| Accept repeated inch words in spoken C900 main size | [ac2ed4bb](https://github.com/Coreandmain-1/waterworks-counter/commit/ac2ed4bbe130b4cc5d06a928132c8fbf37cee286) | `----------+----` | 1 |
| Recognize CTS inlet and CTS outlet for curb stops | [b0726e62](https://github.com/Coreandmain-1/waterworks-counter/commit/b0726e626ef01d992d47105db01b9d7885bfe6fa) | `----------+----` | 1 |
| Level 5 preliminary material takeoff with tubing curb box and meter co | [664d95af](https://github.com/Coreandmain-1/waterworks-counter/commit/664d95afc1308a4881045ac6fce4ed90ef9acf3d) | `----------+----` | 1 |
| Exclude curb boxes from automatic material takeoffs due to burial dept | [af1cb210](https://github.com/Coreandmain-1/waterworks-counter/commit/af1cb21083d450335dc537e2948da29c48b85bf8) | `----------+----` | 1 |
| Exclude copper tubing from material takeoff; focus on fittings and bra | [399220ff](https://github.com/Coreandmain-1/waterworks-counter/commit/399220ff7c30c3523f232dc279f21f01fe72acdf) | `----------+----` | 1 |
| Add MJ bolt gland gasket calculator and IPS transition gasket detectio | [b77cbd27](https://github.com/Coreandmain-1/waterworks-counter/commit/b77cbd27cdeec2a8a7ada7f27667551e1716ffca) | `-------+-++----` | 3 |
| Recognize dictated MJ tee variants and improve mobile parts table | [b845e86a](https://github.com/Coreandmain-1/waterworks-counter/commit/b845e86ad4630f4b956dc95e56988b3f6971ed8d) | `-------+-++----` | 3 |
| Fix Safari output reference and diagnose missing voice requests | [b5dd3199](https://github.com/Coreandmain-1/waterworks-counter/commit/b5dd319918acc2ebdf70670fa02063b5091b7765) | `-------+-++----` | 3 |
| Fix MJ tee voice aliases and multi-fitting hardware totals; flag unsup | [fd6462e1](https://github.com/Coreandmain-1/waterworks-counter/commit/fd6462e1c6586eb7675f35002b37c0806ee51eeb) | `-------+-++----` | 3 |
| Add AFC Series 2500 MJ valve assembly reference for 4 6 8 12 inch size | [6dad7f9b](https://github.com/Coreandmain-1/waterworks-counter/commit/6dad7f9bd72eaaf8b5f165419ea5cf1ec2a8572f) | `-------+-++----` | 3 |
| Allocate standard and transition MJ gaskets per end for IPS and mixed  | [2f844e9c](https://github.com/Coreandmain-1/waterworks-counter/commit/2f844e9c5c8d664a7cd5b8e960ecdb01ead0b6bb) | `-------+-++----` | 3 |
| Fix mixed C900 and IPS end-by-end gasket allocation and spoken SDR spa | [64d3e299](https://github.com/Coreandmain-1/waterworks-counter/commit/64d3e2991bd45fd700b23c20eb60c1f0f456385f) | `-------+-++----` | 3 |
| Add manufacturer-grounded EBAA MEGALUG and Star Pipe STARGRIP restrain | [72d76ce1](https://github.com/Coreandmain-1/waterworks-counter/commit/72d76ce1372c01b5b06faf12e03adb69bef337f9) | `-------+-++----` | 3 |
| Assembly 24: remove duplicate standard MJ gland row when restraint gla | [6ca96fbe](https://github.com/Coreandmain-1/waterworks-counter/commit/6ca96fbe9d37750b794f7b49b4d2040ed1d14517) | `-------+-++----` | 3 |
| Assembly 25: recognize voice dictation EVA and EBBA as EBAA | [60a75901](https://github.com/Coreandmain-1/waterworks-counter/commit/60a759014ac9133d31637e0eaf0d8cd147c3fa51) | `-------+-++----` | 3 |
| Assembly 26: correct voice transcription MJ94 to MJ 90 for | [ef3caed7](https://github.com/Coreandmain-1/waterworks-counter/commit/ef3caed7c5e80f63172f0b2fe6ef988d28cca068) | `-------+-++----` | 3 |
| Assembly 27: separate compact MJ90, MJ45, MJ22 and MJ11 voice transcri | [9abd8d3c](https://github.com/Coreandmain-1/waterworks-counter/commit/9abd8d3c5ca51ef69bed6591e6c0db6e074d5ccd) | `-------+-++----` | 3 |
| Assembly 28: recognize plural restraints in spoken MJ assembly request | [81108468](https://github.com/Coreandmain-1/waterworks-counter/commit/81108468f9be2f2e1bf79436caf2bf2a74922cdb) | `-------+-++----` | 3 |
| Assembly 29: add official EBAA MEGALUG 1100 and 2000PV size-specific c | [2bfe9876](https://github.com/Coreandmain-1/waterworks-counter/commit/2bfe987627ad065620455765575fbbd286eaa2e9) | `-------+-++----` | 3 |
| Assembly 30: add Star Pipe STARGRIP 2026 domestic catalog item codes a | [a6efa866](https://github.com/Coreandmain-1/waterworks-counter/commit/a6efa866ad09040ead59b7116a8e6b24bba365c8) | `-------+-++----` | 3 |
| Assembly 31: enable standalone STARGRIP and MEGALUG voice lookups with | [a3538026](https://github.com/Coreandmain-1/waterworks-counter/commit/a3538026e54530af782b79d9db0c1d2fd77374ec) | `-------+-++----` | 3 |
| Assembly 32: fix double-escaped regex in standalone restraint size par | [aec732cc](https://github.com/Coreandmain-1/waterworks-counter/commit/aec732ccfd970300eb5f2ad909731f3583df55ed) | `-------+-++----` | 3 |
| Assembly 33: add verified HARCO C900 and IPS Class 200 gasketed no-sto | [f93723b1](https://github.com/Coreandmain-1/waterworks-counter/commit/f93723b1a6a26a09d4fd52059b6f12a676a0374f) | `-------+-++----` | 3 |
| Assembly 34: add Inserta Tee SDR35 sewer main lateral connections with | [a3c7d61a](https://github.com/Coreandmain-1/waterworks-counter/commit/a3c7d61ac020f2f894943c9d3b7ad43e57952b4e) | `-------+-++----` | 3 |
| Assembly 35: recognize iPhone transcription 'inserted' as Inserta Tee | [ed22c500](https://github.com/Coreandmain-1/waterworks-counter/commit/ed22c5008ce3f6455b7545c051ff4b73cb539060) | `-------+-++----` | 3 |
| Assembly 36: cover 4, 6, 8, 10, 12 inch SDR35 sewer main sizes with ve | [50928855](https://github.com/Coreandmain-1/waterworks-counter/commit/509288554630c62a73848e945a05cae9f3b67726) | `-------+-++----` | 3 |
| Assembly 37: Fernco 1056 flexible straight and reducing couplings with | [ecb57da9](https://github.com/Coreandmain-1/waterworks-counter/commit/ecb57da96c9d125992f665d5ab93613bced41811) | `-------+-++----` | 3 |
| Assembly 38: Fernco cross-series finder for standard, RC, specialty an | [7ae73d42](https://github.com/Coreandmain-1/waterworks-counter/commit/7ae73d424aa24e06d33ee5d2469e5f9630b7d54f) | `-------+-++----` | 3 |
| Assembly 39: add manufacturer-listed standard Fernco 1001–1056 part-nu | [76b36842](https://github.com/Coreandmain-1/waterworks-counter/commit/76b36842f3d4c0722f2d382da3264ea319c9c28d) | `------++-++----` | 4 |
| Assembly 40: distinguish Fernco standard vs Strong Back RC, only retur | [eee98f78](https://github.com/Coreandmain-1/waterworks-counter/commit/eee98f78ec5c0f0aa14f6ccb404e012c21fb2195) | `------++-++----` | 4 |
| Assembly 41: replace inferred Fernco standard/RC SKUs with catalog-lis | [18842fcd](https://github.com/Coreandmain-1/waterworks-counter/commit/18842fcd17961cd00eabb94d76afa65edc64211e) | `-----+++-++----` | 5 |
| Assembly 42: improve Fernco spoken-size recognition and prominently sh | [d87e3020](https://github.com/Coreandmain-1/waterworks-counter/commit/d87e302069a367e0272bb1852525159b8282c3f3) | `-----+++-++----` | 5 |
| Assembly 43: load Fernco official standard size-code directory 1001-10 | [81010d86](https://github.com/Coreandmain-1/waterworks-counter/commit/81010d866c07620c5c0ee23c72208bf5d81d37be) | `-----+++-++----` | 5 |
| Assembly 44: restore Fernco parts list for exact manufacturer part can | [ffec168c](https://github.com/Coreandmain-1/waterworks-counter/commit/ffec168c53b278f6a6234120313edc47f329d697) | `-----+++-++----` | 5 |
| Assembly 45: route standalone EBAA restraints before MJ assemblies; sh | [7dbd0bde](https://github.com/Coreandmain-1/waterworks-counter/commit/7dbd0bde1ec5d591fb0af227aa0c827e0513d27e) | `-----+++-++----` | 5 |
| Assembly 46: fix gasket/bolt keyword regex in standalone restraint loo | [b3df0893](https://github.com/Coreandmain-1/waterworks-counter/commit/b3df08937bb4f6ddf48894806c237f78743c3d21) | `-----+++-++----` | 5 |
| Assembly 47: normalize iPhone MJTEE transcription to MJ tee for multi- | [53509e71](https://github.com/Coreandmain-1/waterworks-counter/commit/53509e71fd3a5624a6b05a2012bca15cd0f489b1) | `-----+++-++----` | 5 |
| Assembly 48: prevent duplicate MJ tee matches; normalize dictated C900 | [ce681b08](https://github.com/Coreandmain-1/waterworks-counter/commit/ce681b087d4d97155c48185ae9ace2a05da73053) | `-----+++-++----` | 5 |
| Assembly 49: prevent standalone restraint routing when MJ fitting is m | [9ca6558b](https://github.com/Coreandmain-1/waterworks-counter/commit/9ca6558b4a053b948e982707791b9bee3784ebe1) | `-----+++-++----` | 5 |
| Assembly 50: prioritize nominal MJ size with inch unit over DR18 dimen | [53b5ccc7](https://github.com/Coreandmain-1/waterworks-counter/commit/53b5ccc73e69b9bb349f32887213ede064cc60f6) | `-----+++-++----` | 5 |
| Assembly 51 maintenance: normalize dictated M8/MJT, fix IPS and packag | [56dfa403](https://github.com/Coreandmain-1/waterworks-counter/commit/56dfa403498c9e6e14d709e241cb5e060198a93b) | `-----+++-++----` | 5 |
| Add repeatable browser smoke tests for MJ assemblies, dictation, restr | [af72c1e8](https://github.com/Coreandmain-1/waterworks-counter/commit/af72c1e8546342a77386205ad07ddbf9f65afc08) | `-----+++-++----` | 5 |
| Correct smoke test fitting quantities and retain bolt count checks | [916d0756](https://github.com/Coreandmain-1/waterworks-counter/commit/916d0756b870438f1d79da6930edf16ac7062e5d) | `-----+++-++----` | 5 |
| Document current architecture, fixed bugs, release checks, and unresol | [22983305](https://github.com/Coreandmain-1/waterworks-counter/commit/22983305adac85a36dae2b383664d10c64ddf57b) | `-----+++-++----` | 5 |
| ASSEMBLY-52: check spoken requests, quantities, connection types and c | [bf539fb4](https://github.com/Coreandmain-1/waterworks-counter/commit/bf539fb4c5bfe61788cf46721d34039df46ef6bb) | `-----+++?++----` | 5 |
| Exercise lookup and sequential rendering behavior with jsdom regressio | [19f2c08b](https://github.com/Coreandmain-1/waterworks-counter/commit/19f2c08b25b5382e1421e6ab65dbbf6aa17208d7) | `-----+++?++----` | 5 |
| ASSEMBLY-53: add Ford PDF references, 17 indexed models and branch sup | [566ebffd](https://github.com/Coreandmain-1/waterworks-counter/commit/566ebffd06b5595bf5c1cc9da2df77eca185c42c) | `---?-+++?++----` | 5 |
| ASSEMBLY-54: persistent USA fittings voice mode and AY McDonald curb b | [6ecc84ca](https://github.com/Coreandmain-1/waterworks-counter/commit/6ecc84cae78fcd24d87f8d65fe9e0f0e725ed061) | `---?++++?++----` | 6 |
| ASSEMBLY-55: confirm EA restraint dictation and normalize MJ elbow and | [e2e356ea](https://github.com/Coreandmain-1/waterworks-counter/commit/e2e356ead19ce80f67a140fd2f62e61d82498b9f) | `---?++++?++----` | 6 |
| ASSEMBLY-56: normalize hyphenated dictation and isolate Fernco size de | [8add7bd9](https://github.com/Coreandmain-1/waterworks-counter/commit/8add7bd9e1aec509881b7c3b5d3030a914aa236e) | `---?++++?++----` | 6 |
| ASSEMBLY-57: guided saddle-through-curb-stop service checklist with ex | [8fa351f8](https://github.com/Coreandmain-1/waterworks-counter/commit/8fa351f83f23bf766e55b8f5f08dc1fc03e4f69d) | `---?++++?++-?--` | 6 |
| ASSEMBLY-58: confirm merged C900 service dictation and handle spoken s | [4cf7cb80](https://github.com/Coreandmain-1/waterworks-counter/commit/4cf7cb80c609faa8b09b7fafcaf0ab98d847bc61) | `---?++++?++-?--` | 6 |
| ASSEMBLY-59: clarify merged MJ quantities and recognize dictated bend  | [cf3aa331](https://github.com/Coreandmain-1/waterworks-counter/commit/cf3aa331ec84e02f8bc6d907285ad2ccfa96e061) | `---?++++?++-?--` | 6 |
| ASSEMBLY-60: Ford-only threaded connection builder, tee diagram, group | [2aba5d12](https://github.com/Coreandmain-1/waterworks-counter/commit/2aba5d12f824b6aa9c80cbec062842c73a0cd066) | `---?++++?++-?--` | 6 |
| ASSEMBLY-61: Ford saddle-to-corporation bushing checker with 23 catalo | [9a3e7fac](https://github.com/Coreandmain-1/waterworks-counter/commit/9a3e7faceeeeab0befd01a8c4471253277ef9169) | `---?++++?++-??-` | 6 |
| V62: add Ford saddle and Ballcorp guided compatibility review | [3cb2d7cf](https://github.com/Coreandmain-1/waterworks-counter/commit/3cb2d7cf8b766348651a09c029e167f74410a0de) | `---?++++?+?-??-` | 5 |
| V63: prefill spoken C900 and corp dimensions; normalize Polly and corp | [edc157fd](https://github.com/Coreandmain-1/waterworks-counter/commit/edc157fd3d8e54f5ab85ef66bb8cd84964c774af) | `---?++++?+?-??-` | 5 |
| V64: route saddle requests from manual connection builder to service r | [3536ee04](https://github.com/Coreandmain-1/waterworks-counter/commit/3536ee04b0d1aba25c7ced71b38a8b936b47ceeb) | `---?++++?+?-??-` | 5 |
| V65: restore Ford quick lookup and bushing routing, validate Pack Join | [857c0b18](https://github.com/Coreandmain-1/waterworks-counter/commit/857c0b18d607d8690e753da35c376f77b965404c) | `---?++++?+++??-` | 7 |
| V66: separate saddle and stop ports, hold conflicts, parse spoken quan | [0e7cbb9b](https://github.com/Coreandmain-1/waterworks-counter/commit/0e7cbb9b8e38b873691de6348eac6a69ae2f4721) | `---?++++?+++??-` | 7 |
| V67 R1: guard quantities and Ford compatibility; preserve precise MJ a | [6ae0c149](https://github.com/Coreandmain-1/waterworks-counter/commit/6ae0c1491c1d30e571f0afe3beb7fd51c2f1e738) | `---?++++?+++??-` | 7 |
| V67 readiness: gate Ford saddle evidence and classify legacy smoke res | [cf44241d](https://github.com/Coreandmain-1/waterworks-counter/commit/cf44241d40ecceb7ad3865514507f8a0f756af10) | `---?++++?+++??-` | 7 |
| V67: hold unverified Ford options across lookup and builder paths | [c9390bad](https://github.com/Coreandmain-1/waterworks-counter/commit/c9390bad7ac5695a86209b84eb3fad518d246eab) | `---?++++?+++??-` | 7 |
| V67: prevent guessed mixed-end MJ gasket counts | [dd810607](https://github.com/Coreandmain-1/waterworks-counter/commit/dd8106079970c58607bd2ebf9b7b32d5c49dbc61) | `---?++++?+++??-` | 7 |
| V67: surface requested CTS coupling stiffeners without guessing insert | [4af125e1](https://github.com/Coreandmain-1/waterworks-counter/commit/4af125e15bcd4c2a6d71d52718facabcb0c84a26) | `---?++++?+++??-` | 7 |
| V68 | candidate | `++++++++++++?++` | 14 |
