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
  description: "Common governed interface for cloud-itonami/app-itonami-seigen-cue under ADR-2608130100 and ADR-0093.",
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

export const objSeigenPolicyArtifact = defineObject({
  apiName: "SeigenPolicyArtifact",
  displayName: "Seigen Policy Artifact",
  pluralDisplayName: "Seigen Policy Artifacts",
  description: "A versioned CUE policy artifact defining hard limits and immutability rules for a provider-product pair, persisted in graph storage via Cypher.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    version: str(),
    provider: str(),
    product: str(),
    baselineDate: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeigenDidActor = defineObject({
  apiName: "SeigenDidActor",
  displayName: "Seigen DID Actor",
  pluralDisplayName: "Seigen DID Actors",
  description: "A Decentralized Identifier actor that issues, signs, and enforces constraint governance decisions via CLI or MCP interface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    actorRole: str(),
    mcpEndpoint: str(),
    cliCommand: str(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstraintRule = defineObject({
  apiName: "ConstraintRule",
  displayName: "Constraint Rule",
  pluralDisplayName: "Constraint Rules",
  description: "A single CUE-defined hard limit or immutability rule extracted from a policy artifact, evaluated during lint and build phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleType: str(),
    limitValue: int(),
    isEnforced: bool(),
    cueExpression: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphPersistenceRecord = defineObject({
  apiName: "GraphPersistenceRecord",
  displayName: "Graph Persistence Record",
  pluralDisplayName: "Graph Persistence Records",
  description: "A Cypher graph storage record representing a persisted policy artifact or constraint rule in the graph database.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cypherTemplate: str(),
    graphNodeId: str(),
    lastUpsertedAt: ts(),
    readCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLintViolation = defineObject({
  apiName: "LintViolation",
  displayName: "Lint Violation",
  pluralDisplayName: "Lint Violations",
  description: "A recorded violation detected by the seigen-cue-lint CI linter, causing a build error exit code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationCode: str(),
    severity: str(),
    detectedAt: ts(),
    buildExitCode: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPolicyContainsConstraintRule = defineLink({
  apiName: "policyContainsConstraintRule",
  one: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "constraintRules",
      displayName: "constraintRules",
      pluralDisplayName: "constraintRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstraintRule,
    metadata: {
      apiName: "parentPolicy",
      displayName: "parentPolicy",
      pluralDisplayName: "parentPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidActorIssuedPolicy = defineLink({
  apiName: "didActorIssuedPolicy",
  one: {
    object: objSeigenDidActor,
    metadata: {
      apiName: "issuedPolicies",
      displayName: "issuedPolicies",
      pluralDisplayName: "issuedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "issuingActor",
      displayName: "issuingActor",
      pluralDisplayName: "issuingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyPersistedInGraph = defineLink({
  apiName: "policyPersistedInGraph",
  one: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "graphRecords",
      displayName: "graphRecords",
      pluralDisplayName: "graphRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphPersistenceRecord,
    metadata: {
      apiName: "persistedPolicy",
      displayName: "persistedPolicy",
      pluralDisplayName: "persistedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstraintRuleTriggeredViolation = defineLink({
  apiName: "constraintRuleTriggeredViolation",
  one: {
    object: objConstraintRule,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLintViolation,
    metadata: {
      apiName: "triggeringRule",
      displayName: "triggeringRule",
      pluralDisplayName: "triggeringRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidActorDetectedViolation = defineLink({
  apiName: "didActorDetectedViolation",
  one: {
    object: objSeigenDidActor,
    metadata: {
      apiName: "detectedViolations",
      displayName: "detectedViolations",
      pluralDisplayName: "detectedViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLintViolation,
    metadata: {
      apiName: "detectingActor",
      displayName: "detectingActor",
      pluralDisplayName: "detectingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionUpsertSeigenPolicy = defineCreateObjectAction({
  objectType: objSeigenPolicyArtifact,
  apiName: "upsert-seigen-policy",
  displayName: "Upsert Seigen Policy",
  description: "Creates or updates a versioned policy artifact in graph storage using the Cypher upsert template, enforcing immutability on locked versions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    version: reqStr(),
    provider: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLintSeigenConstraints = defineCreateObjectAction({
  objectType: objConstraintRule,
  apiName: "lint-seigen-constraints",
  displayName: "Lint Seigen Constraints",
  description: "Evaluates all constraint rules against current build inputs and produces LintViolation records for any hard-limit breaches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleType: reqStr(),
    limitValue: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveLintViolation = defineCreateObjectAction({
  objectType: objLintViolation,
  apiName: "resolve-lint-violation",
  displayName: "Resolve Lint Violation",
  description: "Marks a detected lint violation as resolved after remediation, recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDidActor = defineCreateObjectAction({
  objectType: objSeigenDidActor,
  apiName: "register-did-actor",
  displayName: "Register DID Actor",
  description: "Registers a new DID actor with its MCP endpoint and CLI command configuration for constraint governance operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    actorRole: reqStr(),
    mcpEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReadGraphPolicy = defineCreateObjectAction({
  objectType: objGraphPersistenceRecord,
  apiName: "read-graph-policy",
  displayName: "Read Graph Policy",
  description: "Retrieves a persisted policy artifact from graph storage using the Cypher read template and increments the read counter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cypherTemplate: reqStr(),
    graphNodeId: reqStr(),
    lastUpsertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
