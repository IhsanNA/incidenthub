# Foundation testing

Run from the repository root with the approved Lerd PHP CLI and Node 22.12+
or a compatible newer Node. No npm installation is required.

```sh
lerd php -l $(find app config public tests/php -name '*.php')
lerd php tests/php/foundation.php
lerd php tests/php/qa-config.php
find public/assets/js scripts tests/js -type f -print0 | xargs -0 -n1 node --check
node --test tests/js/*.test.mjs
node scripts/check-assets.mjs
node tests/js/http.mjs
node tests/js/qa-http.mjs
```

The last two scripts default to the local Lerd site with public/ as document
root. They reject other targets except the exact loopback URL below. The QA
suite also verifies shell methods and encoded private paths. Never target
production. qa-config.php uses disposable files outside the project.

To reproduce the CI HTTP step, run these commands in one environment with
PHP and Node sharing the same loopback network. Start the temporary server
in one terminal, run both Node commands in a second and stop the server
with Ctrl+C when finished.

```sh
php -S 127.0.0.1:8080 -t public
node tests/js/http.mjs http://127.0.0.1:8080
node tests/js/qa-http.mjs http://127.0.0.1:8080
```

## Local skip-link regression

Pass an existing Chrome Headless executable. The following example expects
one matching cached binary. No browser installation or public debug port is needed.

```sh
node tests/js/skip-link.mjs ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell
```

The script uses a temporary profile, emulates both System color schemes at
1440 and 320 px and dispatches Tab, Enter and Tab. It checks the effective
opaque background, actual focused text contrast (4.5:1 minimum), focus outline,
skip destination, next input, hidden layout and reduced motion. This browser
test stays outside the CI matrix. Use the printed request IDs with Lerd lenses.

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
