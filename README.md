# incidenthub
IncidentHub — A web-based IT Incident Management System for reporting, investigating, resolving, and analyzing IT incidents. Built with native PHP, MySQL, and Vanilla JavaScript.

**Report. Respond. Resolve.**

## Current state

Session 01 provides a component library and a read-only foundation health check.
The first paragraph describes the product goal. MySQL, accounts and incident
operations are planned for later sessions. No production URL or release exists.

## Local preview

1. Use the existing Lerd PHP 8.5 environment with its DNS and nginx running.
   PHP syntax targets 8.4 and 8.5. Node 22.12+ is for development checks only.
2. The root .lerd.yaml selects public/ and .php-version pins 8.5. Check the site
   registry first. For a new checkout, link the project only with owner approval.
   Use Lerd MCP site list, site link and diag which. Never serve the repository root.
3. Confirm the resolved document root ends in incidenthub/public. For this
   checkout, open [IncidentHub](http://incidenthub.test/) and the
   [health endpoint](http://incidenthub.test/api/index.php?resource=system&action=health).
   Another checkout may have a different host.
4. No database, Composer install, npm install or build is needed. An optional
   private config/local.php can follow config/local.example.php. Without an override
   the environment label defaults to production and errors remain private.
5. Run the [foundation and QA checks](docs/TESTING.md). The browser regression
   runs locally with an existing Chrome Headless binary.

## Session 01 evidence

- [Implementation and visual review](docs/sessions/session-01/DEVELOPMENT.md)
- [Independent QA and accessibility correction](docs/sessions/session-01/QA_REPORT.md)
- [Final verification and handoff](docs/sessions/session-01/FINAL_REPORT.md)

The [Foundation run for 6cc101c](https://github.com/IhsanNA/incidenthub/actions/runs/53241014739)
passed on PHP 8.4 and 8.5. Deployment remains blocked pending academic approval
and verification of a host that protects private application files.

## Coursework and delivery

The preview uses semantic HTML5, CSS Grid and Flexbox, responsive Bootstrap 5.3,
JavaScript DOM events, native form constraints, PHP and HTTP GET. POST mutations,
sessions, CRUD and MySQLi belong to later sessions. See the [roadmap](docs/ROADMAP.md),
[architecture](docs/ARCHITECTURE.md), [security boundaries](docs/SECURITY.md)
and [requirements](docs/REQUIREMENTS.md). Third-party files retain their licenses
and [integrity records](docs/dependencies.json). Project licensing awaits owner approval.
