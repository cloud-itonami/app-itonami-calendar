import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-calendar under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCalendarEvent = defineObject({
  apiName: "CalendarEvent",
  displayName: "Calendar Event",
  pluralDisplayName: "Calendar Events",
  description: "A nominal calendar event with keyword ID, signed-i64 time coordinates, and bounded duration. At most 8 events per bounded profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    startI64: int(),
    endI64: int(),
    isoStart: str(),
    isoEnd: str(),
    durationPositive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalendarAttendee = defineObject({
  apiName: "CalendarAttendee",
  displayName: "Calendar Attendee",
  pluralDisplayName: "Calendar Attendees",
  description: "An attendee linked to a calendar event, supporting open-schema participant tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attendeeName: str(),
    attendeeRole: str(),
    responseStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalendarResource = defineObject({
  apiName: "CalendarResource",
  displayName: "Calendar Resource",
  pluralDisplayName: "Calendar Resources",
  description: "A bookable resource (room, equipment, or virtual space) that can be linked to events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceName: str(),
    resourceType: str(),
    capacity: int(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOverlapCheck = defineObject({
  apiName: "OverlapCheck",
  displayName: "Overlap Check",
  pluralDisplayName: "Overlap Checks",
  description: "A temporal overlap validation record produced by the Kotoba oracle when comparing two events for shared instants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventAid: str(),
    eventBid: str(),
    overlaps: bool(),
    rankedInstants: int(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A Kotoba-validated rule (event validity or overlap detection) executed from shipped .kotoba artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    kotobaCore: str(),
    hostFallback: bool(),
    throwsOnMissing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceTest = defineObject({
  apiName: "ConformanceTest",
  displayName: "Conformance Test",
  pluralDisplayName: "Conformance Tests",
  description: "A Kotoba conformance test record validating model and oracle behavior against the bounded profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testName: str(),
    testSuite: str(),
    passed: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventHasAttendee = defineLink({
  apiName: "eventHasAttendee",
  one: {
    object: objCalendarEvent,
    metadata: {
      apiName: "attendees",
      displayName: "attendees",
      pluralDisplayName: "attendees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarAttendee,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventUsesResource = defineLink({
  apiName: "eventUsesResource",
  one: {
    object: objCalendarEvent,
    metadata: {
      apiName: "resources",
      displayName: "resources",
      pluralDisplayName: "resources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarResource,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOverlapCheckComparesEvents = defineLink({
  apiName: "overlapCheckComparesEvents",
  one: {
    object: objOverlapCheck,
    metadata: {
      apiName: "comparedEvents",
      displayName: "comparedEvents",
      pluralDisplayName: "comparedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "parentCheck",
      displayName: "parentCheck",
      pluralDisplayName: "parentCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationRuleGovernsEvent = defineLink({
  apiName: "validationRuleGovernsEvent",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "governedEvents",
      displayName: "governedEvents",
      pluralDisplayName: "governedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConformanceTestValidatesRule = defineLink({
  apiName: "conformanceTestValidatesRule",
  one: {
    object: objConformanceTest,
    metadata: {
      apiName: "validatedRules",
      displayName: "validatedRules",
      pluralDisplayName: "validatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "parentTest",
      displayName: "parentTest",
      pluralDisplayName: "parentTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateCalendarEvent = defineCreateObjectAction({
  objectType: objCalendarEvent,
  apiName: "create-calendar-event",
  displayName: "Create Calendar Event",
  description: "Create a new bounded calendar event with keyword ID and signed-i64 time coordinates, enforcing positive duration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    startI64: reqInt(),
    endI64: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckEventOverlap = defineCreateObjectAction({
  objectType: objOverlapCheck,
  apiName: "check-event-overlap",
  displayName: "Check Event Overlap",
  description: "Execute the Kotoba oracle overlap check between two events, ranking four instants into the guest domain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventAid: reqStr(),
    eventBid: reqStr(),
    overlaps: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignResourceToEvent = defineCreateObjectAction({
  objectType: objCalendarResource,
  apiName: "assign-resource-to-event",
  displayName: "Assign Resource to Event",
  description: "Link a bookable resource to a calendar event for scheduling purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceName: reqStr(),
    resourceType: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunConformanceTest = defineCreateObjectAction({
  objectType: objConformanceTest,
  apiName: "run-conformance-test",
  displayName: "Run Conformance Test",
  description: "Execute a Kotoba conformance test suite and record pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testName: reqStr(),
    testSuite: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "register-validation-rule",
  displayName: "Register Validation Rule",
  description: "Register a Kotoba-validated rule with its core artifact path and host fallback configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    kotobaCore: reqStr(),
    hostFallback: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
