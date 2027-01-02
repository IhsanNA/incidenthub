# Security boundaries

Serve public/ only. Keep app, config, database, storage, tests, scripts and docs
outside the document root. Keep credentials out of the repository, DOM, URLs,
audit metadata and logs. The optional local override is trusted private PHP.
Do not place backups under public/. Disable displayed PHP errors at the host too.

The shell and API restrict scripts, styles, connections and fonts to the same
origin. CSP permits data images for Bootstrap controls. Framing, base URI changes
and cross-origin form submission are blocked. No permissive CORS or local HSTS.
The preview uses plain text DOM updates. Only ih.theme may persist in localStorage.
The health endpoint reveals no runtime, database or configuration details.

## Required before protected features

Enforce default-deny server policies, ownership and assignment per object.
Require CSRF on every mutation including login, registration and logout.
Rotate sessions, check active status and auth_version and enforce 30 minutes
idle and 8 hours absolute lifetime. Use HttpOnly, suitable SameSite and production
Secure cookies. Hash passwords of at least 12 characters, reject bcrypt inputs
above 72 bytes if selected, rate-limit authentication and return generic errors.
Use least privilege, safe audit metadata, validation, context escaping and atomic
updates. No production secrets in CI.

## Deployment gate

Deployment is blocked. Reassess before Session 02 ends. The lecturer specified
Vercel. InfinityFree is only a candidate. Its [support guidance](https://forum.infinityfree.com/t/cant-access-file/82747)
indicates that files outside htdocs may be deleted. Reject any arrangement
that exposes private files. Verify provider rules, PHP extensions, session storage,
MySQLi, imports, HTTPS, cookie behavior, resource caps, same-origin JSON responses
and free terms on an authorized environment. No host has been approved or deployed.
