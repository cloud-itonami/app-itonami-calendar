import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCalendarEvent = defineObject({
  apiName: "CalendarEvent",
  displayName: "Calendar Event",
  pluralDisplayName: "Calendar Events",
  description: "A scheduled calendar event with bounded duration, signed-i64 time coordinates, and Kotoba-validated overlap semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    durationMinutes: int(),
    isRecurring: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalendarAttendee = defineObject({
  apiName: "CalendarAttendee",
  displayName: "Calendar Attendee",
  pluralDisplayName: "Calendar Attendees",
  description: "A participant linked to a calendar event, tracked through the open-schema CLJC model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    responseStatus: str(),
    isOrganizer: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalendarResource = defineObject({
  apiName: "CalendarResource",
  displayName: "Calendar Resource",
  pluralDisplayName: "Calendar Resources",
  description: "A bookable resource (room, equipment, or virtual space) that can be assigned to calendar events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceName: str(),
    capacity: int(),
    isAvailable: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A Kotoba-validated rule governing event admission, sourced from model.kotoba or validate.kotoba cores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleSource: str(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceTest = defineObject({
  apiName: "ConformanceTest",
  displayName: "Conformance Test",
  pluralDisplayName: "Conformance Tests",
  description: "A test record validating parity between Kotoba oracle decisions and CLJC host implementations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testName: str(),
    kotobaResult: str(),
    hostResult: str(),
    parityAchieved: bool(),
    runTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOverlapCheck = defineObject({
  apiName: "OverlapCheck",
  displayName: "Overlap Check",
  pluralDisplayName: "Overlap Checks",
  description: "A record of an overlap detection between two calendar events, decided by the Kotoba model.kotoba/overlaps? rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventAid: str(),
    eventBid: str(),
    overlaps: bool(),
    overlapMinutes: int(),
    checkedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkEventSubjectToRule = defineLink({
  apiName: "eventSubjectToRule",
  one: {
    object: objCalendarEvent,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "governingEvent",
      displayName: "governingEvent",
      pluralDisplayName: "governingEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConformanceTestCoversRule = defineLink({
  apiName: "conformanceTestCoversRule",
  one: {
    object: objConformanceTest,
    metadata: {
      apiName: "coveredRules",
      displayName: "coveredRules",
      pluralDisplayName: "coveredRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "testedBy",
      displayName: "testedBy",
      pluralDisplayName: "testedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOverlapCheckInvolvesEvent = defineLink({
  apiName: "overlapCheckInvolvesEvent",
  one: {
    object: objOverlapCheck,
    metadata: {
      apiName: "involvedEvents",
      displayName: "involvedEvents",
      pluralDisplayName: "involvedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "sourceOverlapCheck",
      displayName: "sourceOverlapCheck",
      pluralDisplayName: "sourceOverlapCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCalendarToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCalendarGovernedRecords",
      displayName: "itonamiCalendarGovernedRecords",
      pluralDisplayName: "itonamiCalendarGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiCalendarToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCalendarDomainItems",
      displayName: "itonamiCalendarDomainItems",
      pluralDisplayName: "itonamiCalendarDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateCalendarEvent = defineCreateObjectAction({
  objectType: objCalendarEvent,
  apiName: "create-calendar-event",
  displayName: "Create Calendar Event",
  description: "Creates a new calendar event with positive duration, validated against Kotoba model invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignResourceToEvent = defineCreateObjectAction({
  objectType: objCalendarEvent,
  apiName: "assign-resource-to-event",
  displayName: "Assign Resource to Event",
  description: "Links a CalendarResource to a CalendarEvent, checking capacity and availability constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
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
  description: "Executes the Kotoba model.kotoba/overlaps? rule between two events and records the result.",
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

export const actionRegisterValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "register-validation-rule",
  displayName: "Register Validation Rule",
  description: "Registers a new Kotoba-sourced validation rule for event admission governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleSource: reqStr(),
    isEnforced: reqBool(),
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
  description: "Executes a Kotoba oracle vs CLJC host parity test and records the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testName: reqStr(),
    kotobaResult: reqStr(),
    hostResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
