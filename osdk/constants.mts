export const REPO_FULL_NAME = "cloud-itonami/app-itonami-calendar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-calendar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicalendar" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCalendar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Calendar Ontology" as const;
export const ONTOLOGY_SUMMARY = "A bounded calendar domain ontology governing event scheduling, resource allocation, attendee management, and Kotoba-validated conformance testing for the Itonami calendar application." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCalendarToRepositoryAnchor",
    "fromObject": "CalendarEvent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCalendarToCanonicalParent",
    "fromObject": "CalendarEvent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-calendar-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CalendarEvent": "entityId",
  "CalendarAttendee": "entityId",
  "CalendarResource": "entityId",
  "ValidationRule": "entityId",
  "ConformanceTest": "entityId",
  "OverlapCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-calendar-event": {
    "objectType": "CalendarEvent",
    "primaryKey": "entityId"
  },
  "assign-resource-to-event": {
    "objectType": "CalendarEvent",
    "primaryKey": "entityId"
  },
  "check-event-overlap": {
    "objectType": "OverlapCheck",
    "primaryKey": "entityId"
  },
  "register-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "run-conformance-test": {
    "objectType": "ConformanceTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
