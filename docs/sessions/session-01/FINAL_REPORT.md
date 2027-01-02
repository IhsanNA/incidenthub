# Session 01 · Project Foundation

Stage 05 verification on 2027-01-02 WIB. Evidence applies to the feature
branch at the fix checkpoint. Documentation commit, push, subsequent checks,
pull request and merge remain owner actions. This is not a production release.

## Scope and implementation

WP01–WP12 established governance, local setup, private PHP bootstrap, public
shell and health endpoint, vendored assets, branding, responsive components,
theme behavior, tests, CI and documentation. The local preview at
http://incidenthub.test demonstrates controls and alerts without operational data.
Only public/ is served. The native IncidentHub namespace maps to app/ through
a restricted autoloader. Strict PHP targets 8.4 and 8.5. Environment validation,
UTC and response protections are shared. The modular monolith will add service
and repository layers when business features require them.

The semantic HTML shell uses local Bootstrap CSS, modular CSS and native ES
modules. The composer renders text through textContent. Only ih.theme persists.
Node is used for development checks. The allowlisted same-origin GET endpoint
/api/index.php?resource=system&action=health reports foundation availability only.

## Checkpoint and historical evidence

| Checkpoint | Commit | Foundation workflow |
|---|---|---|
| Initial main | fe80fa345166aaf41ea0b59ae41ba94dd8da94c3 | Outside the verification scope |
| Implementation | 7ca52f6eed3591da712b15f3b52914892bee2d64 | [53165058538](https://github.com/IhsanNA/incidenthub/actions/runs/53165058538) · both jobs passed previously |
| Independent QA | 80d918f5fa4b0c3f5d0b64a56ce335a4fdc24f58 | [53167963867](https://github.com/IhsanNA/incidenthub/actions/runs/53167963867) · both jobs passed previously |
| Fix and expanded CI | 6cc101c1b096e6cc2af14e689cb8056fc698dc11 | [53241014739](https://github.com/IhsanNA/incidenthub/actions/runs/53241014739) · verified in Stage 05 |

- [Development](DEVELOPMENT.md) records the original 17/17 basic groups,
  12/12 targeted branding groups and the subsequent exact owner SVG correction.
  The owner approved all six visual areas including the Resolution Flow identity.
- [Independent QA and remediation](QA_REPORT.md) records 12 domains and 25
  verification groups, 24 PASS and 1 FAIL. S01-QA-001 was MEDIUM. Bootstrap's
  light link color gave only 4.302:1 against #F8FAFC. Dark measured 7.797:1.
  Stage 04 applied --ih-link only to the main skip anchor and passed 13/13
  remediation groups. Those results are historical and are not summed into
  the new regression results.

## Final regression and defect disposition

Commands follow [TESTING.md](../../TESTING.md). Local CLI was Lerd PHP
8.5.12 with host Node 26.15.0. Lerd nginx and PHP-FPM 8.5 were running.
Each row describes one command group executed in Stage 05.

| Group | Method | Current result |
|---|---|---|
| F1 | lerd php -l on app, config, public and tests/php | PASS · 11 files clean |
| F2 | lerd php tests/php/foundation.php | PASS · 8 success messages covering bootstrap, autoload, UTC and configuration |
| F3 | lerd php tests/php/qa-config.php | PASS · missing and invalid classes, valid merges and invalid overrides in isolated fixtures |
| F4 | find and node --check on application JS, scripts and JS tests | PASS · all files parsed |
| F5 | node --test --test-isolation=none tests/js/*.test.mjs | PASS · 3 cases, including denied storage and system changes |
| F6 | node scripts/check-assets.mjs | PASS · 13 files matched |
| F7 | node tests/js/http.mjs | PASS · shell and exact health JSON 200, POST and PUT health 405, missing pair 400, unknown routes 404 and nine private paths 404 |
| F8 | node tests/js/qa-http.mjs http://incidenthub.test | PASS · 5 cases including arrays, method rules, encoded paths, cache and CSP |
| F9 | node tests/js/skip-link.mjs with installed Chromium headless shell build 1259 | PASS · both system modes at both widths, actual styles and keyboard assertions |

Fresh F9 measurements from focused text against the effective body background:

| Theme | Foreground | Background | 1440 px | 320 px |
|---|---|---|---|---|
| Light | #4338CA | #F8FAFC | 7.554:1 | 7.554:1 |
| Dark | #C7D2FE | #0B1120 | 12.623:1 | 12.623:1 |

First Tab revealed the outlined skip link. Enter selected #main and the next
Tab reached Message. The link stayed in bounds, hidden geometry was restored,
and reduced motion yielded a zero-duration button transition. No page
exception. A desktop portal startup warning did not prevent testing. Lerd
request lenses returned no issues for 006640dc254140832d, 006640dc2593f1f22e,
006640dc25b014732e and 006640dc25cda1f22f. S01-QA-001 remains RESOLVED.
There are zero known open confirmed defects in this scope.

## Security, assets and scope

All 63 committed files matched their Git blobs before documentation edits.
No unexpected symlink, personal config, browser profile, dump or secret pattern
was found. git check-ignore matched root vendor, config/local.php, .env,
.lerd.local.yaml, report directories and a backup probe. Public vendor files
remain tracked. Seven SVGs passed structural and active-reference screening.
Both brand files match the approved SHA-256
`552e3d48d1ed6e037ab6a1a7a24c5d506ac2f26e57c4802ac2b7e5d296a3626d`.

[Manifest](../../dependencies.json) hashes were also checked against Git blobs.
Bootstrap 5.3.8 CSS and MIT license (2 files), Inter 4.1 and JetBrains Mono
2.304 with OFL licenses (2 each), Lucide 0.468.0 with ISC and Feather MIT
attribution (7) total 13 files. No runtime CDN. Checksums establish consistency,
not independent provenance. CSP, nosniff, framing, referrer, cache and CORS
assertions passed on sampled responses. The review does not certify security.

No database work, accounts, sessions, RBAC, operational dashboard, protected
routing, services, incidents, post-mortems, analytics or deployment were added.

## Current CI evidence

Read-only GitHub Actions API queries matched the Foundation push run 53241014739
to the full fix SHA above and .github/workflows/ci.yml. Conclusion SUCCESS.
[PHP 8.4 job 164876053704](https://github.com/IhsanNA/incidenthub/actions/runs/53241014739/job/164876053704)
and [PHP 8.5 job 164876053490](https://github.com/IhsanNA/incidenthub/actions/runs/53241014739/job/164876053490)
both concluded SUCCESS. All eight steps per job succeeded. None failed or skipped.
The exact committed workflow was parsed with fy-tool and compared with the
reported steps. It runs the following commands unconditionally in both jobs.

| Successful step | Evidence from workflow at run SHA |
|---|---|
| PHP syntax and foundation | Lint, foundation.php and php tests/php/qa-config.php |
| JavaScript and asset integrity | Syntax, Node unit tests and node scripts/check-assets.mjs |
| Loopback HTTP smoke | Temporary PHP server rooted at public/, curl readiness, http.mjs and node tests/js/qa-http.mjs http://127.0.0.1:8080 |

Execution evidence is the job and step API plus the exact committed workflow.
Raw console logs were unavailable after retries. Both QA scripts are the last
commands in their respective successful steps, with no conditional execution
or error suppression. The asset command likewise ends its step. Full SHA action
pins, contents read, disabled credential persistence, standard Ubuntu runner and
eight-minute timeout remain intact. The browser script is syntax-checked in CI
and executed only locally. No deployment step or new workflow run initiated.

## Final verification domains

| Domain and objective | Method and result | Status | Boundary |
|---|---|---|---|
| FV01 · Confirm baseline | pwd, git rev-parse, log, status, ls-tree and show matched root, branch, parent chain and all 63 files. Clean start. | PASS | Local refs only, no fetch |
| FV02 · Verify architecture | Reviewed bootstrap, configuration, shell, API, assets and changes since implementation. Only application change was scoped skip-link CSS | PASS | Future layers deferred |
| FV03 · Regress foundation | F1–F9 passed locally | PASS | Local PHP 8.5, remote matrix separately |
| FV04 · Confirm defect closure | F9 and committed CSS. Both focused ratios above 4.5 | PASS | Sampled two widths |
| FV05 · Check isolation and integrity | Lerd site list, status, which, Git blob scan and F6–F8 confirmed public/ isolation and dependency inventory | PASS | Scoped checks only |
| FV06 · Preserve approved UI | Brand hashes, CSS diff, F5 and F9 support the six owner approvals | PASS | Wider browser coverage from earlier QA |
| FV07 · Verify updated CI | Exact run and successful matrix steps above | PASS | Applies to fix commit only |
| FV08 · Review acceptance | Original IDs mapped below, resolved accessibility finding included | PASS | No future business coverage |
| FV09 · Verify scope and cost | Tree, roadmap and workflow inspection. No added paid service or out-of-scope module | PASS | Billing dashboard not inspected |
| FV10 · Complete documentation | Reviewed global guidance, three ADRs and session records. Added this report and updated README, changelog and development log | PASS | Owner documentation commit still pending |

## Session 01 acceptance

The table retains the original identifiers. Historical evidence is used where
the reviewed files and owner decisions remain unchanged.

| Criterion | Status | Evidence |
|---|---|---|
| S01-AC-001 | PASS | FV01 workspace and Git root match |
| S01-AC-002 | PASS | feat/01-foundation and local origin/feat/01-foundation at fix SHA, main at base |
| S01-AC-003 | PASS | Original README lines retained in diff from main |
| S01-AC-004 | PASS | Ignore probes and committed manifest checks |
| S01-AC-005 | PASS | Lerd resolved incidenthub/public |
| S01-AC-006 | PASS | F2–F3 bootstrap and autoload |
| S01-AC-007 | PASS | F1 syntax |
| S01-AC-008 | PASS | F2–F3 nonsecret configuration and invalid override tests |
| S01-AC-009 | PASS | F5, F7 and prior X1 semantic tree |
| S01-AC-010 | PASS | F7 exact health response |
| S01-AC-011 | PASS | F7–F8 negative routes and methods |
| S01-AC-012 | PASS | F7–F8 private and encoded paths |
| S01-AC-013 | PASS | F7–F8 security headers and F9 local page |
| S01-AC-014 | PASS | F6 plus 13 committed hashes and licenses |
| S01-AC-015 | PASS | F5, prior D1/T1 network evidence and unchanged asset references |
| S01-AC-016 | PASS | Exact brand hashes and owner approval |
| S01-AC-017 | PASS | Unchanged tokens and font assets, F9 and owner review |
| S01-AC-018 | PASS | Owner review, prior J3 and unchanged components |
| S01-AC-019 | PASS | Severity and lifecycle text retained |
| S01-AC-020 | PASS | Non-operational preview and unchanged composer |
| S01-AC-021 | PASS | F5, F9 and prior J2 storage behavior |
| S01-AC-022 | PASS | F9 plus prior V1 six widths and Firefox V2 smoke |
| S01-AC-023 | PASS | Prior X1/X2, X3 correction verified by F9 |
| S01-AC-024 | PASS | Independent J1–J3, unchanged event code, F5 and F9 |
| S01-AC-025 | PASS | TESTING.md and F1–F9 |
| S01-AC-026 | PASS | Parsed, pinned least-privilege workflow and updated QA steps |
| S01-AC-027 | PASS | Foundation 53241014739, both jobs successful |
| S01-AC-028 | PASS | Global docs, ADRs and exactly three session records |
| S01-AC-029 | PASS | Explicit hosting block and cost qualifications |
| S01-AC-030 | PASS | Commit scope, read-only Git, documentation-only finalization |

30 PASS, zero failed or blocked criteria for the foundation scope.

## Readiness, limitations and handoff

**READY FOR FINAL DOCUMENTATION CHECKPOINT.** No confirmed defect remains
open. The branch has not been merged. The reviewer performed no Git writes,
PR operations, service changes, installs, database work or deployments.

Additional service cost observed for this work was Rp0. GitHub billing and
remaining allowance were not audited. Chrome coverage is local only. Firefox
had a rendering smoke check, not full interaction parity. No formal accessibility
certification. The lecturer requested Vercel. Substitution approval is pending.
InfinityFree may delete files outside htdocs. Keep deployment blocked until
an authorized free host can preserve private files and pass runtime checks.

The owner should review and commit the four documentation files through
Ziggity, push feat/01-foundation, verify the new Foundation matrix, open a PR
to main and wait for PR checks. Use a merge commit to preserve checkpoints.
Confirm the merge before a separately authorized Session 02 planning stage.
No tag or release is due. After plan approval the owner creates
feat/02-auth-database from updated main. Check PHP-FPM extension parity,
database engine and isolation for incidenthub_dev and incidenthub_test before
approved setup. Finalize the dictionary and migration plan before schema changes.
Reassess hosting before Session 02 ends. Dynamic view cleanup belongs to Session 03.
