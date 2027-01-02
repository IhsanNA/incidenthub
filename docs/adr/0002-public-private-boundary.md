# ADR 0002 · Isolated public document root

Status — Accepted by owner, Session 01.

## Context
Configuration, implementation code and development artifacts must never be
downloadable. Local server fallback behavior may return the shell for unknown paths.

## Decision
Set public_dir to public in project-scoped Lerd configuration. Resolve PHP
imports from fixed private paths. Explicitly reject unknown shell paths.
Confirm docroot and run HTTP boundary checks before sharing a preview.

## Alternatives and consequences
Repository-root serving and host-specific deny rules leave security dependent
on individual file filters. Require hosting that supports private placement.
InfinityFree requires renewed evaluation before Session 02 ends. A host that
cannot meet this constraint blocks deployment until the owner resolves it.
