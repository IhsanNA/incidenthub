# Architecture

The browser loads public/index.php once. The preview uses a blocking local
appearance initializer before styles, then native ES modules for theme and
form events. Only the theme string persists. Form content stays in the DOM.

The shell accepts GET and HEAD on / and /index.php. Unknown fallback paths
return 404. The API accepts GET /api/index.php?resource=system&action=health.
It returns success, message and data.status set to ok. It reports foundation
availability only. A malformed pair returns 400, unknown routes 404, and
unsupported methods 405 with Allow. Failures return success false and a safe
error code and message. There are no POST actions yet.

Both entry points load app/bootstrap.php. The native IncidentHub namespace
maps to app/. Fixed configuration files supply a validated environment.
UTC, private error responses and HTTP security headers apply centrally.

## Planned layers and relationships

Future hash navigation will use a single route registry and same-origin API client.
Explicit routes will dispatch through middleware, controllers, validation, policies,
transactional services and MySQLi repositories. GET reads and POST mutates.
Use prepared statements, allowlisted ordering and locking for concurrent changes.
The protected layout will have a collapsible sidebar and mobile off-canvas menu,
split-screen authentication, incident tables and service cards.

Exactly eight business tables are planned. No database is connected yet.

```mermaid
erDiagram
  users ||--o| user_preferences : owns
  users ||--o{ services : creates_or_owns
  users ||--o{ incidents : reports
  users o|--o{ incidents : handles
  services ||--o{ incidents : affected
  incident_categories ||--o{ incidents : classifies
  incidents ||--o{ incident_updates : records
  users ||--o{ incident_updates : authors
  incidents ||--o| postmortems : documents
  users ||--o{ postmortems : writes
  users o|--o{ activity_logs : acts
```

Session 02 will approve the physical dictionary, versioned migrations, technical
migration and rate-limit tables, schema snapshot and isolated fixtures.
Reserve incidenthub_dev and incidenthub_test. Production uses a host-assigned
name. Verify isolation before any destructive test. See the decisions in adr/.
