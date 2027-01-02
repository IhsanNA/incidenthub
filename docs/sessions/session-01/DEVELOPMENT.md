# Session 01 · Project Foundation · Stages 01–02

## Stage 01 implementation

2027-01-01 (WIB). Owner approved S1–S5, WP01–WP12 and basic tests only.
The target is a local component preview and foundation health check. No business
routes, database access, authentication, full navigation or deployment.

## Work packages and evidence

| WP | Stage 01 result |
|---|---|
| 01 | Verified cwd and Git root at ~/IhsanNA/college/web_programming/projectIndividu/incidenthub. Clean feat/01-foundation, origin https://github.com/IhsanNA/incidenthub.git. HEAD, main and local origin/main all fe80fa345166aaf41ea0b59ae41ba94dd8da94c3. No remote refresh. |
| 02 | Extended the original README. Added governance, ignore rules, attributes, editor settings and changelog. |
| 03 | Added app/bootstrap.php, autoloader and fixed config paths with environment validation. PHP 8.4 language target. |
| 04 | Added public/index.php, public/api/index.php, safe errors, JSON and security headers. |
| 05 | Vendored four pinned dependencies with licenses and docs/dependencies.json. |
| 06 | Created original Resolution Flow SVG, favicon and brand tokens. |
| 07 | Added five modular CSS files with responsive flow, cards, controls and reduced motion. |
| 08 | Added labeled examples, alert composer and typography samples. No operational records. |
| 09 | Added .js modules, pre-paint initializer and theme-only persistence. Private package.json declares ES modules without npm dependencies. |
| 10 | Added tests/php, tests/js and scripts/check-assets.mjs. Ran basic checks below. |
| 11 | Added .github/workflows/ci.yml. Local syntax and checks verified. Hosted matrix pending. |
| 12 | Updated six global documents, three ADRs and this record. Visual handoff prepared. |

## Environment

CachyOS, Zsh, Node 26.15.0, Lerd 1.37.1, PHP CLI 8.5.12 via lerd php.
Module listing included mysqli, session, json, openssl, mbstring, ctype, filter
and hash. CLI evidence does not establish FPM extension parity. Lerd site list
had no IncidentHub registration. Project .lerd.yaml selects public_dir public.
Lerd diag check returned zero errors and warnings. Site link generated
.php-version (8.5). Lerd diag which confirmed PHP-FPM 8.5 and the project's
public/ root at http://incidenthub.test. No setup wizard, migrations or workers.
The CLI test runner used host Node. Lerd reported Node 22 for the site.

## Asset verification

Downloaded individual files over HTTPS from tagged official repositories.
Checked release metadata, license text, file signatures or CSS banner and
computed SHA-256 locally. See ../../dependencies.json for URLs, per-file sizes
and hashes. Hashes detect later drift and are not independent signed attestations.
Public advisory queries were incomplete for Bootstrap, Inter and Lucide. No
claim of a comprehensive vulnerability scan. No runtime CDN or npm install.

| Component | Distribution | Bytes including licenses |
|---|---|---:|
| Bootstrap 5.3.8 | MIT, CSS only. Native controls need no JS bundle. | 233204 |
| Inter 4.1 | OFL 1.1, variable WOFF2 | 356620 |
| JetBrains Mono 2.304 | OFL 1.1, regular WOFF2 | 96563 |
| Lucide 0.468.0 | ISC and Feather MIT attribution, five SVGs | 3669 |

## Basic test evidence

Exact local commands are in ../../TESTING.md. PHP means lerd php tests/php/foundation.php.
HTTP means node tests/js/http.mjs against the linked site. Browser means a
temporary Node DevTools pipe harness and existing Chrome Headless 160.0.8195.19
with an isolated profile. No browser package installation. The temporary
harness is outside the repository. These are basic observations only.

| ID | Method and expected result | Observed | Status |
|---|---|---|---|
| B01 | lerd php -l on app, config, public and tests/php, clean syntax | 10 PHP files clean after correction. Relinted changed shell. | PASS |
| B02 | PHP bootstrap must load and use UTC | Baseline, bootstrap and UTC checks succeeded | PASS |
| B03 | PHP config validation must reject invalid environment | Defaults, example keys, testing and rejection checks succeeded | PASS |
| B04 | PHP namespace must resolve and ignore unrelated classes | JsonResponse loaded and foreign namespace ignored | PASS |
| B05 | node --check for each application, test and check script | All exited successfully | PASS |
| B06 | node --test tests/js/*.test.mjs, system changes and storage fallback | Both theme cases passed, including blocked storage | PASS |
| B07 | Node structure test and git check-ignore for private artifacts | Single shell, root allowlist and four ignore samples matched | PASS |
| B08 | node scripts/check-assets.mjs, manifest integrity | All 13 files matched sizes and SHA-256 | PASS |
| B09 | HTTP GET /, expect HTML shell | 200 and Component library heading | PASS |
| B10 | curl -i and HTTP GET health, expect exact contract | 200 application/json, success true, approved message, status ok | PASS |
| B11 | HTTP POST and PUT health, expect 405 | Both 405, Allow GET, safe JSON | PASS |
| B12 | HTTP missing pair and unknown resource/action | 400, 404, 404 with expected error codes | PASS |
| B13 | HTTP private path checks, expect 403 or 404 | Nine 404 responses after fallback fix | PASS |
| B14 | HTTP check shell and API headers | CSP frame restriction, DENY, nosniff, no-referrer and no CORS origin | PASS |
| B15 | Browser smoke, expect working controls and no document overflow | Four widths, system change, light selection, dark reload, literal markup and visible initial focus worked | PASS |
| B16 | Browser network and font checks, expect local assets | Local CSS, JS, SVG and WOFF2 responded 200. Both fonts loaded. No page error observed. | PASS |
| B17 | fy-tool .github/workflows/ci.yml and compare steps to local checks | YAML parsed, SHA pins verified via GitHub API, local equivalents ran under Lerd. No hosted execution. | PASS |

Final HTTP run included shell request 006640402bc401927 and health
006640402bc881337. Private targets were /app/bootstrap.php, /config/app.php,
/docs/dependencies.json, /tests/php/foundation.php, /.git/HEAD, /.env,
/database/, /storage/ and /README.md. No private content returned.

Chrome viewport widths 1440, 768, 390, 320 yielded equal document and client
widths of 1425, 753, 375 and 305 respectively on the final run. The OS emulation
changed system appearance to dark and reduced button transition duration to 0s.
The first Tab focused Skip to content with solid outline. Chrome emitted a
desktop portal registration warning on the first launch. No page exception was
observed. Lerd request lenses returned no issues for browser request IDs
0066403ff1dc09d35, 0066403ff3f474526, 00664040a024cc42f and 00664040a267b333f.
Static assets had no request IDs. Final optimize_route showed no flagged routes
in 26 samples. This is not a performance benchmark.

## Corrections during implementation

1. Initial PHP test imports lacked namespace separators. Corrected both and
   repeated lint and PHP tests without warnings.
2. Lerd fallback returned shell HTML with status 200 for /docs/dependencies.json.
   Confirmed the body was HTML rather than the private manifest. Restricted
   the shell to / and /index.php. Repeated the HTTP suite and browser smoke.

## Acceptance traceability

IDs below use the S01-AC- prefix. Results include basic verification and the targeted Stage 02 review.
NOT RUN rows identify pending parts even where supporting checks succeeded.

| ID | Status | Evidence and remaining scope |
|---|---|---|
| 001 | PASS | pwd and Git root matched WP01 |
| 002 | PASS | Owner-created feature branch matched local base. Live remote freshness unverified. |
| 003 | PASS | README diff retained both original lines |
| 004 | PASS | B07 and BR-11. All 13 public dependencies eligible for tracking. |
| 005 | PASS | diag which and B13 |
| 006 | PASS | B02 and B04 |
| 007 | PASS | B01 |
| 008 | PASS | B03 and review of fixed config without DB access |
| 009 | PASS | B07, B09 and browser heading |
| 010 | PASS | B10 |
| 011 | PASS | B11–B12 |
| 012 | PASS | B13 scoped checks |
| 013 | PASS | B14 and B16 |
| 014 | PASS | B08 and license inspection |
| 015 | PASS | B07 and local-only browser requests in B16 |
| 016 | PASS | Owner explicitly approved the exact supplied Resolution Flow SVG after re-review. Logo and favicon match the approved digest. |
| 017 | PASS | Owner approved typography and colors. BR-10 confirmed both fonts and primary color. |
| 018 | PASS | Owner approved components and spacing. BR-10 confirmed representative controls. |
| 019 | PASS | Four text-coded severity badges and five named lifecycle steps |
| 020 | PASS | Content inspection and browser composer exercise, no dashboard data |
| 021 | PASS | B06 and B15 including persistence after reload |
| 022 | PASS | Owner approved responsive appearance. BR-08 verified the revised header at four widths. |
| 023 | PASS | B15 and BR-09. Decorative image, adjacent brand name and contrast checked. Full QA pending. |
| 024 | NOT RUN | No browser errors observed and literal text verified. Independent event review pending. |
| 025 | PASS | Native commands repeated locally, see TESTING.md |
| 026 | PASS | B17 local workflow inspection, read permission, pinned actions and no deploy |
| 027 | NOT RUN | Awaiting owner push and actual CI evidence |
| 028 | PASS | Stage 01 document inventory only |
| 029 | PASS | SECURITY.md records hosting blocker. No paid action. |
| 030 | PASS | Scope and working tree review, unchanged HEAD, no Git writes |

## Stage 02 · Owner review and targeted branding revision

2027-01-01 (WIB). The owner requested a more professional identity and retained
concept A, Resolution Flow. Branding required re-review. The owner approved the
visual direction, typography and colors, light and dark themes, components and
spacing, and responsive appearance. Only branding was reopened.

The previous crossing curves looked like two unrelated routes. The new mark
joins a pale indigo response branch to a white check-shaped path ending in one
rising arrow. Equal stroke weights, tighter tile corners and a subtle indigo
edge preserve definition on dark backgrounds. After an initial Chrome render,
the upper branch moved left to separate it from the arrowhead at small sizes.
The favicon simplifies the junction on a 16-unit grid. Only the two files in
public/assets/images/brand/ (resolution-flow.svg and favicon.svg) and this
record changed. The existing 38px logo slot, wordmark, tokens and behavior remain.

### Initial revision regression evidence (superseded artwork)

Temporary Chrome Headless DevTools checks ran in an isolated profile. Size
inspection used a transient canvas with both decoded local SVGs on white and
dark header backgrounds. No gallery or new dependencies were added to the app.

| ID | Method and expected behavior | Observed | Status |
|---|---|---|---|
| BR-01 | XML parsing and browser decode | Both parsed and decoded, square 48 and 16 viewBoxes | PASS |
| BR-02 | Local curl and byte comparison | Both 200 image/svg+xml, identical to disk | PASS |
| BR-03 | Check XML element and attribute allowlists | Only svg, rect and path. No active content or external references | PASS |
| BR-04 | Inspect Chrome renders at 16, 24, 32, 40, 48, 64 and 80 px | Branch, check and arrow distinguishable on both backgrounds | PASS |
| BR-05 | Select light and inspect brand bounds | Visible square logo and aligned wordmark on white | PASS |
| BR-06 | Select dark and inspect brand bounds | Visible indigo edge and aligned wordmark on #111827 | PASS |
| BR-07 | Emulate dark then light with System selected | Both appearance changes followed the OS | PASS |
| BR-08 | Compare header, brand, selector and document bounds | At 1440, 768, 390 and 320 px in both themes, 38 × 38 logo, no clipping, overlap or horizontal overflow | PASS |
| BR-09 | Inspect alt, adjacent text and relative luminance | Empty alt avoids repeating IncidentHub. Wordmark 17.85:1 light and 16.19:1 dark. White and pale strokes on indigo 6.29:1 and 4.22:1 | PASS |
| BR-10 | Chrome composer, labels and computed styles plus node --test tests/js/*.test.mjs | Alert text updated, four badges, five steps, Inter, JetBrains Mono and #4F46E5 retained. Node tests passed | PASS |
| BR-11 | node scripts/check-assets.mjs and Git eligibility checks below | All 13 verified, eligible and untracked | PASS |
| BR-12 | lerd php tests/php/foundation.php, node tests/js/http.mjs and browser event capture | PHP and HTTP checks passed including 200 shell and health, headers, negative routes and nine private 404s. No browser page errors | PASS |

The existing .gitignore line 6 is /vendor/ and applies at repository root.
git check-ignore -v --no-index returned exit 1 and no matches for all manifest
paths, while vendor/probe.php matched the root rule. git ls-files --others
--exclude-standard returned the exact 13 manifest paths when scoped to them.
git ls-files returned zero tracked manifest files. No ignore change or staging.

Lerd request lenses reported no issues for browser requests 006640433c1dd1d310
and 006640436ece9b6219. The existing desktop portal warning recurred at browser
startup. The render check does not test browser tab cache refresh or establish
WCAG compliance. Technical rendering checks do not grant visual approval.

## Stage 02 · Exact owner-supplied branding correction

The owner rejected the preceding revision because it differed from the selected
concept. Its design and rendering evidence above are historical. Replaced both
public/assets/images/brand/resolution-flow.svg and favicon.svg with the same
owner-provided source. The 80 × 80 viewBox, inset 76 × 76 indigo rectangle,
radius 17, white 5-unit strokes, rounded caps and joins and both path strings
are preserved. No separate favicon geometry or changes to HTML, CSS or JS.

| Targeted check | Result | Evidence |
|---|---|---|
| XML and identity | PASS | Both parsed and shared SHA-256 552e3d48d1ed6e037ab6a1a7a24c5d506ac2f26e57c4802ac2b7e5d296a3626d |
| Local asset delivery | PASS | curl returned 200 image/svg+xml for each. cmp confirmed both matched disk. |
| Chrome rendering | PASS | Inspected both images at 16, 24, 32, 40, 48, 64 and 80 px on light and dark surfaces. |
| Theme and layout | PASS | System followed dark and light emulation. Both manual themes retained the 38px header slot at 1440, 768, 390 and 320 px without clipping, overlap or horizontal overflow. |
| Browser diagnostics | PASS | No page errors observed. Lerd lenses reported no issues for 00664044ac6325f21d. The existing desktop portal warning recurred at Chrome startup. |

This targeted check did not verify favicon cache refresh in the owner's browser.

## Stage 02 · Final owner acceptance

The initial review accepted five areas and requested a branding revision.
After selecting concept A and rejecting the first revision, the owner supplied
the exact SVG and approved that correction on re-review. No further visual
changes were requested. Final visual acceptance is 6/6.

| Review area | Owner decision |
|---|---|
| Branding and visual identity | APPROVED |
| Modern Professional + DevOps visual direction | APPROVED |
| Typography and colors | APPROVED |
| Light and dark themes | APPROVED |
| Components and spacing | APPROVED |
| Responsive appearance | APPROVED |

### Implementation checkpoint preparation

Rechecked both approved SHA-256 values against the correction record. Local
HTTP returned 200 image/svg+xml for each and both responses matched disk
byte for byte. Reused the exact correction's Chrome rendering and viewport
evidence. The original BR table describes the superseded design.

The branch remained feat/01-foundation at fe80fa3. The proposed checkpoint
contains one modified README and 58 new files. All 13 dependency and license
files passed integrity checks and are eligible for normal staging. The root
/vendor/ exclusion remains correct. Browser profiles were outside the project.

## Gates

28 of 30 criteria have supporting PASS evidence. S01-AC-024 awaits independent
event review and S01-AC-027 awaits actual CI. The owner controls staging,
commit and push through Ziggity. Checkpoint 01 is pending. No independent QA,
conditional fixes, final verification, merge or Session 02 has started.
PHP 8.4 execution remains pending. Production deployment remains blocked by
academic and secure hosting requirements. Additional cost Rp0.
