# IncidentHub requirements

Build a single-workspace IT incident management system for a small engineering
team. Target v1.0.0. Maintain six sessions, English UI and documentation,
Indonesian owner communication, free digital services and owner-controlled Git.

## Functional scope

- AUTH and PROF provide session login, registration as Reporter only, account
  security, profile and preferences. USR protects the last active Admin and
  Engineers with unresolved assignments. LOG is an append-only Admin audit view.
- DASH and SVC show authorized operational data. Exclude archived entities from
  operational totals. Admins manage service cards. A service name and environment
  pair is unique. Include Cloud Server, owner and Partial Outage. Archive only
  after all associated incidents are resolved.
- INC uses a table with filters, deterministic sorting and pagination (10 by
  default, 100 maximum). Categories are fixed reference data with no CRUD UI.
  Codes use INC-YYYY-000001 with the Asia/Jakarta year at reporting and a
  globally increasing number that never resets annually. Never use MAX + 1.
- SEV preserves suggested and effective severity separately. ASN reserves assignment
  to Admins. LIFE progresses Reported → Investigating → Identified → Monitoring →
  Resolved. Return to Investigating from Identified or Monitoring, or reopen
  Resolved with a reason. Retain first acknowledgment, clear current resolution
  on reopen and preserve TIME history. Require active assignment and stage evidence.
- TIME protects internal notes. Reporters see only permitted public events on their
  own incidents. Admins and assigned Engineers manage the response. RCA permits
  one post-mortem per resolved incident. Require completion for SEV1 and SEV2
  after resolution. Reopening returns completed reviews to draft.
- ANA uses authorized report-date cohorts and includes applicable archived history.
  Measure severity, status, service, trends, first acknowledgment delay, current
  resolution delay, resolution rate, distinct reopened incidents and qualifying
  post-mortem completion. Undefined results display N/A.

Store UTC and display Asia/Jakarta in 24-hour format. Use fictional Indonesian
fixtures with example.com addresses in isolated environments. No automatic
monitoring, workers, external alerts, multi-tenancy or SitePulse integration.

## Academic release conditions

The lecturer specified Vercel. Obtain explicit substitution approval before
using another host. Verify the live URL, database and HTTPS. Produce a print-ready
297 × 420 mm A3 infographic with genuine screenshots. The owner publishes the
LinkedIn update with the URL and infographic and captures the evidence.
