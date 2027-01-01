# Release roadmap

| Session | Branch | Exit scope |
|---|---|---|
| 01 Project Foundation | feat/01-foundation | Shell, design system, health API, tests and CI |
| 02 Authentication & Database | feat/02-auth-database | Migrations, fixtures, isolated DBs, authentication, policies and hosting reassessment |
| 03 Dashboard & Service Management | feat/03-dashboard-services | Protected SPA, dashboard foundation, services, users and preferences |
| 04 Incident Management | feat/04-incident-management | Incidents, severity, assignment, lifecycle, timeline and audit viewer |
| 05 Post-mortem & Analytics | feat/05-postmortem-analytics | Reviews, historical analytics and real dashboard charts |
| 06 Production Release | feat/06-production-release | Regression, approved deployment, evidence and owner release |

Each session starts with read-only discovery. After approval the owner creates
the branch from the updated default branch. Separate implementation and basic
tests, brief visual review, independent QA, conditional fixes and final verification.
The owner reviews, stages, commits and pushes actual changes via Ziggity. Use
merge commits to preserve history. Confirm merge and readiness before the next
session. Require separate approval for release and publication.
