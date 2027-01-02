# IncidentHub · Session 01 · Independent QA

Stage 03, 2027-01-01 WIB. Scope is the committed foundation. The QA checkpoint
is ready to record evidence. One MEDIUM accessibility defect remains open.
Application, branding, configuration and workflow files have not been changed.

## Baseline and method

- Repository ~/IhsanNA/college/web_programming/projectIndividu/incidenthub.
  Branch feat/01-foundation. Clean starting status with upstream
  origin/feat/01-foundation. HEAD and the local upstream ref both pointed to
  7ca52f6eed3591da712b15f3b52914892bee2d64, subject
  "feat(foundation): initialize IncidentHub project foundation".
  Parent fe80fa345166aaf41ea0b59ae41ba94dd8da94c3.
- Compared the 59 Git tree blobs byte for byte with local files before adding
  tests. Git operations were read-only. No fetch or remote writes.
- Lerd diag which confirmed PHP-FPM 8.5 and incidenthub/public at
  http://incidenthub.test. Native CLI 8.5.12, Node 26.15.0, Chrome Headless
  via a temporary DevTools pipe harness, cached Firefox via screenshot CLI.
  Browser profiles and capture files stayed outside the repository.
- Evaluated implementation against the original acceptance criteria. Prior
  approval is evidence of owner preference only. Reran the basic checks using
  the commands in ../../TESTING.md. B01–B04 map to P1, B05–B07 to J1/R1,
  B08 to D1, B09–B14 to H1/S1, B15–B16 to V1/J2 and B17 to C1/C2.
  Do not add those historical groups to the totals below.
- Additional commands from the project root, with the linked local site up.
  The PHP fixture uses a temporary private directory and only a copy of the
  reader and safe defaults. It never changes the real configuration.
  Both new scripts are explicit local checks outside the existing CI selection.

```sh
lerd php -l tests/php/qa-config.php
lerd php tests/php/qa-config.php
node --check tests/js/qa-http.mjs
node --test --test-isolation=none tests/js/qa-http.mjs
```

## Evidence register

One result per row, including manual review where specified. Across 12 domains,
25 checks yielded 24 PASS and 1 FAIL. These are grouped objectives, not individual
assertions, requests or viewport combinations. The failed check is intentionally
left open. The automated command suites exited successfully.

| ID | Domain | Method and expectation | Actual | Status |
|---|---|---|---|---|
| R1 | QA01 | Git status, rev-parse, ls-tree and show. Match baseline, complete tree and stage scope | All 59 matched, including 13 third-party files. No symlinks, private overrides, profiles, DB or future modules | PASS |
| R2 | QA01 | Scan HEAD bytes for common key/token patterns, credential URLs and personal paths. Check ignore rules | No indicator matched. Root vendor, local config, .env and storage log probes ignored. Public assets tracked | PASS |
| A1 | QA02 | Inspect PHP, CSS, JS and AGENTS.md for module boundaries and conventions | Strict PHP, fixed entry points, narrow namespace, layered CSS, external scripts and native modules. No speculative business layers | PASS |
| P1 | QA03 | Lerd multi-file lint and native foundation.php. Expect clean parses, UTC and valid bootstrap | All 10 committed PHP files parsed. Eight baseline checks succeeded including foreign namespace and unknown environment | PASS |
| P2 | QA03 | qa-config.php. Exercise merge, rejection and class lookup | New file linted. Missing/invalid names ignored. No override and empty override preserved production. Testing/development selected. Invalid string, array and non-array override rejected | PASS |
| H1 | QA04 | node tests/js/http.mjs. Match shell and health contract, reject unknown routes | HTML 200, JSON 200, success true, approved message and only status ok in data. POST/PUT 405 with Allow GET. Missing pair 400, unknown resource/action 404 | PASS |
| H2 | QA04 | qa-http.mjs first two cases. Reject missing, blank, array and wrong-case fields safely | Six malformed pairs returned 400 JSON. Case and trailing space returned 404. Extra format field did not change JSON dispatch | PASS |
| H3 | QA04 | qa-http.mjs method checks. Verify shell versus API method rules | HEAD shell 200 empty, POST shell 405 Allow GET, HEAD. HEAD and OPTIONS health 405 Allow GET, HEAD body empty | PASS |
| S1 | QA05 | Both HTTP scripts. Deny private, encoded, backup and unknown paths | Original nine returned 404. Additional nine returned 403 or 404 including encoded Git, config and docs paths | PASS |
| S2 | QA05 | Inspect headers, returned errors and catch blocks. Require no sensitive diagnostics | nosniff, DENY, no-referrer, no permissive CORS, no-store and restricted CSP observed. No PHP banner on sampled routes or stack/path leaks in checked JSON. Generic 500 branches reviewed statically | PASS |
| S3 | QA05 | Parse committed SVGs and check for script elements, handlers and references | Seven SVGs parsed. Only expected drawing elements and no active references. Approved brand assets retained | PASS |
| J1 | QA06 | node --check, native tests and source review. Require single module entry and safe storage | All JS parsed. Three structure/theme cases passed. Only ih.theme stored. No persistent form input or session storage in browser sample | PASS |
| J2 | QA06 | Emulate OS changes, manual choices, reload, invalid value and throwing storage getter | Manual Light resisted OS dark. System followed dark and light. Dark survived reload. Invalid and denied storage fell back to System. Manual Dark still worked when denied | PASS |
| J3 | QA06 | Re-import app.js then observe composer mutations on one submit. Check validity, plain text and reset | Empty and whitespace invalid. Literal markup produced zero child elements and one message mutation. Success selected. Reset restored initial message and warning. No page exception | PASS |
| V1 | QA07 | Chrome geometry in both themes, six widths with a 96-character unbroken message | All 12 samples had zero horizontal overflow. Brand 38 × 38 separated from theme group, selector inside viewport, no checked panel, badge, step or button overflow. Fonts and images loaded | PASS |
| V2 | QA07 | Existing Firefox headless screenshot at 1024 × 840. Inspect visible layout | Header, forms, cards and lifecycle rendered without visible collision. Startup/exit diagnostics described below. No interaction parity claim | PASS |
| X1 | QA08 | Inspect Chrome accessibility tree, language, headings and form names | English title and lang, one main and h1, four h2 sections, labeled three radios, textbox, combobox and both buttons. Decorative images, named states and polite status region | PASS |
| X2 | QA08 | Tab, Enter on skip, Tab through controls, arrow selection and reduced motion | Skip targeted #main, next Tab reached Message, then Alert type, Preview alert and Reset. Separate Tab reached System and Right selected Light. Solid 3px outlines. Reduced motion yielded 0s button transition | PASS |
| X3 | QA08 | Compare normal text against 4.5:1 in both themes using computed colors | Light skip text only 4.302:1. Dark 7.797:1. See S01-QA-001 | FAIL |
| D1 | QA09 | node scripts/check-assets.mjs plus hashing Git blobs, checking sources, attribution and browser network | All 13 sizes and hashes matched. Four pinned upstream tags, licenses and local-only resources confirmed | PASS |
| D2 | QA09 | Read public upstream advisory lists and compare returned ranges to shipped versions | Two Bootstrap items outside the shipped version range. Other three repositories returned empty lists. Limited to published upstream data | PASS |
| C1 | QA10 | fy-tool .github/workflows/ci.yml and workflow review | Parsed YAML. Push main and feat/**, PR main, contents read, no checkout credentials persisted, pinned actions, 8-minute jobs, native checks, asset verification and loopback smoke. No deployment or production secrets | PASS |
| C2 | QA10 | GitHub Actions runs query by HEAD SHA and jobs API. Require both PHP jobs green | Foundation run 53165058538 succeeded on both versions. No unsuccessful job steps returned | PASS |
| T1 | QA11 | Time three sequential local GETs per route. Inspect Chrome resources before and after interactions | All six 200. No repeat resource growth during sampled interactions. See measurements | PASS |
| M1 | QA12 | Review project docs, three ADRs and DEVELOPMENT.md against charter and tree | Six sessions, private layout, hosting gate, decisions and actual stage history consistent. Prior pending CI statement describes the earlier checkpoint. Current evidence below | PASS |

## Independent review details

The two fixed entry points share bootstrap, headers, autoload and environment
validation. Config uses array_replace with a private override. The router compares
literal values and passes no request field to PHP include or callable selection.
Error handling is intentionally small. No invalid production config was injected.
The only shell functionality is a component demonstration. No migrations,
transactions, authentication, session security, CSRF, business roles or production
TLS were evaluated. These are N/A at this stage.

The early appearance initializer avoids waiting for modules. Theme normalization
also occurs in the module. Keep these two paths synchronized. bindTheme and
bindPreview register listeners per call, without a teardown. The current app
initializes once for the document lifetime. Re-importing the identical ES module
URL did not duplicate rendering. A future remountable view needs explicit cleanup.
Neither observation is a confirmed current defect.

Browser procedure used a fresh profile, Network, Runtime and Log events, DOM
geometry after fonts loaded, the accessibility tree and real keyboard dispatch.
Widths were 1440, 1280, 1024, 768, 390 and 320 CSS px in Light and Dark.
For the storage exception, a new-document script supplied a throwing getter.
A MutationObserver counted changes on the status paragraph. Repeating the module
import and submitting literal strong-tag text once must cause one change.
Chrome emitted a desktop portal warning. Firefox emitted internal Juggler and
Nimbus shutdown messages after saving the screenshot. No application-origin
error was observed in Chrome. Lerd request lenses showed no issues for sampled
browser document IDs 0066404a0af987e236, 0066404a0d80ce2336, 0066404a11f173f237,
0066404a12c2ebd337, 0066404a1394111238, 0066404a29bba4d338 and the Firefox
window request 00664049a50ca59226. Static responses carried no request ID.

## Confirmed defect

### S01-QA-001 · Light skip-link contrast · MEDIUM · OPEN

- Scope: public/index.php skip link and public/assets/css/base.css link styling.
  Related criteria S01-AC-017 (color context) and S01-AC-023 (failed).
- Impact: the first keyboard navigation aid can be harder to read for low-vision
  users. The link still functions. No data exposure or service interruption.
- Reproduce: in Chrome choose Light, navigate to the page start and press Tab
  once. Inspect the focused Skip to content link. Repeat in Dark. Read computed
  text color, transparent link background and effective body background.
- Expected: normal text at least 4.5:1 under
  [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
  Actual: 14px, weight 400, #0D6EFD on #F8FAFC gives 4.302:1. Dark
  #6EA8FE on #0B1120 gives 7.797:1. Reproduced with keyboard and direct focus.
  Ratios use linearized sRGB relative luminance and the 0.05 offset.
- Recommended Stage 04 correction: scope the existing high-contrast link token
  to the skip link, retain keyboard visibility and leave global branding intact.
  Regression: assert both focused text ratios without rounding up, visible outline,
  Enter navigation and subsequent focus at Message in both themes.

Other computed samples in light/dark were panel copy 7.58/9.53, input border
3.16/4.67 and white primary text 6.29 in both themes. The status live region was
inspected without a screen reader. No WCAG certification or exhaustive color audit.

## Dependency and CI evidence

Verified SHA-256 consistency with docs/dependencies.json, including Git blobs.
Bootstrap 5.3.8 CSS and MIT license occupy 233204 bytes. Inter 4.1 and JetBrains
Mono 2.304 with OFL files use 356620 and 96563 bytes. Lucide 0.468.0, five icons
and ISC/Feather MIT attribution use 3669 bytes. Total 690056 bytes including
licenses. Hash agreement does not independently authenticate upstream authors.

Read-only GitHub repository advisory queries succeeded after network retries.
[Bootstrap advisory 1](https://github.com/twbs/bootstrap/security/advisories/GHSA-hhp5-vh47-5858)
and [advisory 2](https://github.com/twbs/bootstrap/security/advisories/GHSA-pj28-6c95-2682)
list >= 6.0.0-alpha.1 and < 6.0.0-alpha.2. The project ships CSS only at 5.3.8.
The rsms/inter, JetBrains/JetBrainsMono and lucide-icons/lucide repository
advisory endpoints returned empty arrays. This is not a vulnerability guarantee.

[Foundation run 53165058538](https://github.com/IhsanNA/incidenthub/actions/runs/53165058538)
matched 7ca52f6eed3591da712b15f3b52914892bee2d64. Both foundation (8.4) and
foundation (8.5) concluded success. No failed step. The CI jobs use checkout
v7.0.1 and setup-php 2.41.0 pinned by full SHA. This evidence covers the
implementation commit only. No workflow was triggered by the reviewer.

## Lightweight performance sample

Three sequential curl GETs per URL over local HTTP, no load generation.
Shell 5119 bytes took 3.968, 1.844 and 5.995 ms. Health 88 bytes took 1.825,
4.271 and 1.758 ms. A fresh Chrome navigation reported loadEventEnd 124.8 ms,
one document and 18 local resource entries. The count stayed at 18 during
component and viewport changes before another navigation. Inter was the largest
single asset at 352240 bytes. No external requests or sustained polling observed.
This sample cannot establish production speed, long-term memory usage or absence
of leaks.

## Original acceptance traceability

IDs below retain the S01-AC- prefix from the approved plan. Evidence references
the register above and the owner's 6/6 review in DEVELOPMENT.md.

| ID | Result | Evidence |
|---|---|---|
| 001 | PASS | R1 cwd and root |
| 002 | PASS | R1 branch, parent and upstream |
| 003 | PASS | M1 README and initial description retained |
| 004 | PASS | R2 exclusions and D1 committed assets |
| 005 | PASS | Lerd document root and S1 |
| 006 | PASS | P1 bootstrap, P2 class lookup |
| 007 | PASS | P1 lint |
| 008 | PASS | P1 and P2 safe configuration |
| 009 | PASS | J1 and X1 single semantic shell |
| 010 | PASS | H1 exact health JSON |
| 011 | PASS | H1–H3 route and method failures |
| 012 | PASS | S1 private URLs |
| 013 | PASS | S2 headers and V1 resources |
| 014 | PASS | D1 manifest and licenses |
| 015 | PASS | D1 and T1 local requests |
| 016 | PASS | Owner approved exact SVG, V1 and S3 |
| 017 | PASS | Approved typography, brand tokens and measured primary color retained |
| 018 | PASS | Owner approval, J3 and V2 |
| 019 | PASS | X1 named severity and status labels |
| 020 | PASS | A1 and V2 component examples without operational records |
| 021 | PASS | J2 persistence and denied storage |
| 022 | PASS | V1 six widths in both themes and V2 smoke |
| 023 | FAIL | X1 and X2 work, X3 fails light skip-link readability. S01-QA-001 |
| 024 | PASS | J1–J3 runtime, event review and literal rendering |
| 025 | PASS | P1, J1, H1 and D1 commands reproduced |
| 026 | PASS | C1 permissions, pins and scope |
| 027 | PASS | C2 actual matching workflow and both jobs |
| 028 | PASS | M1 and this Stage 03 record. Final report deferred |
| 029 | PASS | M1 accurate blocked deployment and zero additional service cost |
| 030 | PASS | R1 scope and final read-only checks |

29 PASS, 1 FAIL. The visual approval remains recorded. Full acceptance is pending.

## Disposition

Ready for QA checkpoint 02. Recommended owner commit:
`test(foundation): add comprehensive QA coverage and findings`.
Include this report, docs/DEVELOPMENT_LOG.md, tests/js/qa-http.mjs and
tests/php/qa-config.php only. No fixes included. No staging, commit, push,
deployment, database activity or dependency installation by the reviewer.
After owner checkpoint confirmation and separate approval, prioritize the one
open contrast finding in Stage 04. Do not begin final verification yet.

## Stage 04 · Remediation and regression · 2027-01-02 WIB

**S01-QA-001 · MEDIUM · RESOLVED locally.** The Stage 03 register above
remains the original 25 checks, 24 PASS and one FAIL. The owner committed
that evidence as 80d918f5fa4b0c3f5d0b64a56ce335a4fdc24f58. Before editing
application CSS, the new Chrome regression reproduced X3 against that baseline
at 1440 and 320 CSS px. Bootstrap's ordinary link color was too light for
the body surface. The single scoped rule in public/assets/css/base.css now
applies the existing --ih-link token to the visually hidden main-content
anchor. No markup, palette or focus behavior changed.

| System theme | Effective background | Original text and ratio | Resolved token and measured ratio |
|---|---|---|---|
| Light | #F8FAFC | #0D6EFD · 4.302:1 | #4338CA · 7.554:1 |
| Dark | #0B1120 | #6EA8FE · 7.797:1 | #C7D2FE · 12.623:1 |

The browser measured both resolved token values before the change and actual
computed foreground colors after it. Threshold comparisons use unrounded
relative luminance. See ../../TESTING.md for the reproducible commands.

| Check | Evidence | Result |
|---|---|---|
| BF-01 | Expected reproduction. Before the fix, Chrome failed only the two Light contrast assertions | PASS |
| BF-02 | Light 7.554:1 at both widths, above 4.5 | PASS |
| BF-03 | Dark 12.623:1 at both widths, above 4.5 | PASS |
| BF-04 | System remained selected and followed both emulated OS modes | PASS |
| BF-05 | First Tab revealed Skip to content in each fresh page | PASS |
| BF-06 | Focus outline active with positive width. Reduced motion button transition 0s | PASS |
| BF-07 | Enter changed location hash to #main | PASS |
| BF-08 | Following Tab focused the Message input | PASS |
| BF-09 | Link bounds inside viewport above header, no horizontal overflow. Hidden width and header/main offsets returned to initial values | PASS |
| BF-10 | Diff limited application changes to anchor color. Both original branding hashes retained. Tokens, fonts, components and theme code unchanged | PASS |
| BF-11 | tests/js/skip-link.mjs failed before and passed after with the same Chrome and four combinations | PASS |
| BF-12 | Lerd PHP 8.5.12 lint on 11 files, native tests, Node syntax and unit suites, shell, API, headers, private paths and all 13 dependency hashes passed | PASS |
| BF-13 | QA config and all five QA HTTP cases passed. Both HTTP scripts passed on Lerd and temporary PHP loopback, unsupported target rejected. fy-tool parsed the workflow | PASS |

Lerd request lenses reported no issues for the eight Chrome page responses
before and after. The existing desktop portal startup warning recurred. The
browser regression is local only. It does not assert full WCAG compliance.

The approved coverage improvement adds qa-config.php to each PHP matrix job
and qa-http.mjs to the existing loopback step. The latter validates the exact
origin before any request and preserves manual redirect handling. The temporary
loopback server ran inside Lerd with PHP 8.5.12 and Node 24.22.1 and was stopped
after both suites. No new dependency, database or deployment.

[Implementation CI](https://github.com/IhsanNA/incidenthub/actions/runs/53165058538)
covered 7ca52f6. [QA checkpoint CI](https://github.com/IhsanNA/incidenthub/actions/runs/53167963867)
matched 80d918f5fa4b0c3f5d0b64a56ce335a4fdc24f58. Both earlier runs succeeded
on PHP 8.4 and 8.5 under the previous workflow. Stage 04 remote CI is NOT RUN.

**Current local acceptance: 30/30 PASS.** S01-AC-023 now passes from BF-02
through BF-11 plus the Stage 03 semantics evidence. The other 29 results remain
supported by the original matrix, including AC-027 for the verified checkpoint.
No additional visual approval requested. Owner checkpoint 03, updated remote
matrix results and separate Stage 05 verification remain pending.
