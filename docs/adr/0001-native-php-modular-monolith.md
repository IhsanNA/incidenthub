# ADR 0001 · Native PHP modular monolith

Status — Accepted by owner, Session 01.

## Context
The course requires native PHP and MySQL. The application must remain operable
on modest hardware without a Node production runtime.

## Decision
Use one PHP deployment, strict types, a namespace-based autoloader and two
fixed HTTP entry points. Add controllers, policies, services and MySQLi
repositories incrementally. Use GET for reads and POST for approved mutations.
Keep the SPA browser layer in native modules with eventual hash navigation.

## Alternatives and consequences
Framework scaffolding and separate services add dependencies beyond the approved
scope. Native PHP keeps deployment small and makes routing, validation, error
handling and transaction tests explicit project responsibilities. Target PHP 8.4
and test with 8.5 as well. Revisit only after a compatibility decision.
