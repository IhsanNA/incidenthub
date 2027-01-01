# Foundation testing

Run from the repository root with the approved Lerd PHP CLI and Node 22.12+
or a compatible newer Node. No npm installation is required.

```sh
lerd php -l $(find app config public tests/php -name '*.php')
lerd php tests/php/foundation.php
find public/assets/js scripts tests/js -type f -print0 | xargs -0 -n1 node --check
node --test tests/js/*.test.mjs
node scripts/check-assets.mjs
node tests/js/http.mjs
```

The last check requires the confirmed local incidenthub.test site with public/
as document root. The script allows only that site or the CI loopback URL.
It checks status codes, JSON, headers and inaccessible private paths. It sends
unsupported methods only to the read-only health route. Never target production.

For a basic browser smoke check use an isolated temporary browser profile,
capture browser and network errors, load the page at 1440, 768, 390 and 320 px,
inspect document width and loaded fonts, exercise the alert as text and reload
a chosen theme. Review Lerd request lenses for responses with a request ID.
Full keyboard, contrast, device, error-state and regression checks belong to QA.

The CI workflow uses a standard Ubuntu runner, PHP 8.4 and 8.5, runner Node,
read-only repository permissions and pinned actions. It starts a transient
loopback PHP server rooted at public/ for the HTTP script. A local YAML parse
cannot establish remote workflow success. Check account allowance before push.
No production credentials or deployment steps. For future DB tests verify the
isolated test target and obtain explicit approval before setup or destructive work.

Use PASS, FAIL, BLOCKED, SKIPPED, NOT RUN or N/A. Record expected and observed
results, limitations and reproducible findings. Separate QA findings from fixes.
