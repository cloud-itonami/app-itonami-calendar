<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-calendar — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-calendar-v1`
- **Display Name**: Itonami Calendar Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCalendarToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCalendarToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CalendarEvent` (PK: `entityId`) — A scheduled calendar event with bounded duration, signed-i64 time coordinates, and Kotoba-validated overlap semantics.
- `CalendarAttendee` (PK: `entityId`) — A participant linked to a calendar event, tracked through the open-schema CLJC model.
- `CalendarResource` (PK: `entityId`) — A bookable resource (room, equipment, or virtual space) that can be assigned to calendar events.
- `ValidationRule` (PK: `entityId`) — A Kotoba-validated rule governing event admission, sourced from model.kotoba or validate.kotoba cores.
- `ConformanceTest` (PK: `entityId`) — A test record validating parity between Kotoba oracle decisions and CLJC host implementations.
- `OverlapCheck` (PK: `entityId`) — A record of an overlap detection between two calendar events, decided by the Kotoba model.kotoba/overlaps? rule.
