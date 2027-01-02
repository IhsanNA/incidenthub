# ADR 0003 · Pinned local browser assets

Status — Accepted by owner, Session 01.

## Context
The browser should load independently of external CDNs and build tools.
Third-party versions, attribution and changes must be reviewable.

## Decision
Ship pinned Bootstrap CSS, two WOFF2 fonts and selected Lucide SVG files.
Record SHA-256, byte count and upstream paths in docs/dependencies.json.
Resolve relative upstream paths against each package source. Preserve license
files verbatim. Use .js application modules and development-only Node scripts.

## Alternatives and consequences
CDNs introduce runtime network dependencies. Bundlers add a build step.
Local copies require deliberate updates, license review and checksum refresh.
No Bootstrap JS is needed for native controls. Defer Chart.js until Session 05.
Before CSS loads, a small local initializer reads only ih.theme to avoid a
theme flash. The module handles system changes and fallback if storage fails.
