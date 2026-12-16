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

export const objSeigenPolicyArtifact = defineObject({
  apiName: "SeigenPolicyArtifact",
  displayName: "Seigen Policy Artifact",
  pluralDisplayName: "Seigen Policy Artifacts",
  description: "A versioned CUE policy artifact defining hard limits and immutability rules for a Cloudflare Pipelines product surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    version: str(),
    baselineDate: ts(),
    isActive: bool(),
    lastModifiedAt: ts(),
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

export const objConstraintRule = defineObject({
  apiName: "ConstraintRule",
  displayName: "Constraint Rule",
  pluralDisplayName: "Constraint Rules",
  description: "An individual hard limit or immutability rule extracted from a CUE policy artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleType: str(),
    limitValue: dbl(),
    isImmutable: bool(),
    cuePath: str(),
    severity: str(),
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

export const objLintViolation = defineObject({
  apiName: "LintViolation",
  displayName: "Lint Violation",
  pluralDisplayName: "Lint Violations",
  description: "A detected violation of a constraint rule during CUE linting, surfaced as a build error.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationCode: str(),
    message: str(),
    detectedAt: ts(),
    isResolved: bool(),
    resolvedByActorId: str(),
    resolvedAt: ts(),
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

export const objSeigenDidActor = defineObject({
  apiName: "SeigenDidActor",
  displayName: "Seigen DID Actor",
  pluralDisplayName: "Seigen DID Actors",
  description: "A Decentralized Identifier (DID) actor registered to perform constraint governance operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    displayName: str(),
    registeredAt: ts(),
    isActive: bool(),
    actorRole: str(),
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

export const objGraphPersistenceRecord = defineObject({
  apiName: "GraphPersistenceRecord",
  displayName: "Graph Persistence Record",
  pluralDisplayName: "Graph Persistence Records",
  description: "A record of a Cypher upsert operation that persisted a policy artifact into graph storage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cypherTemplate: str(),
    persistedAt: ts(),
    success: bool(),
    nodeCount: int(),
    relationshipCount: int(),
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

export const linkConstraintRuleTriggeredLintViolation = defineLink({
  apiName: "constraintRuleTriggeredLintViolation",
  one: {
    object: objConstraintRule,
    metadata: {
      apiName: "lintViolations",
      displayName: "lintViolations",
      pluralDisplayName: "lintViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLintViolation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeigenDidActorResolvedLintViolation = defineLink({
  apiName: "seigenDidActorResolvedLintViolation",
  one: {
    object: objSeigenDidActor,
    metadata: {
      apiName: "resolvedViolations",
      displayName: "resolvedViolations",
      pluralDisplayName: "resolvedViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLintViolation,
    metadata: {
      apiName: "resolvedBy",
      displayName: "resolvedBy",
      pluralDisplayName: "resolvedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeigenPolicyArtifactPersistedViaGraphRecord = defineLink({
  apiName: "seigenPolicyArtifactPersistedViaGraphRecord",
  one: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "persistenceRecords",
      displayName: "persistenceRecords",
      pluralDisplayName: "persistenceRecords",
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

export const linkSeigenDidActorRegisteredPolicyArtifact = defineLink({
  apiName: "seigenDidActorRegisteredPolicyArtifact",
  one: {
    object: objSeigenDidActor,
    metadata: {
      apiName: "registeredPolicies",
      displayName: "registeredPolicies",
      pluralDisplayName: "registeredPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "registeredBy",
      displayName: "registeredBy",
      pluralDisplayName: "registeredBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "seigenCueConstraintGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "seigenCueConstraintGovernanceGovernedRecords",
      displayName: "seigenCueConstraintGovernanceGovernedRecords",
      pluralDisplayName: "seigenCueConstraintGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeigenPolicyArtifact,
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
  apiName: "seigenCueConstraintGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "seigenCueConstraintGovernanceDomainItems",
      displayName: "seigenCueConstraintGovernanceDomainItems",
      pluralDisplayName: "seigenCueConstraintGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeigenPolicyArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionUpsertSeigenPolicy = defineCreateObjectAction({
  objectType: objSeigenPolicyArtifact,
  apiName: "upsert-seigen-policy",
  displayName: "Upsert Seigen Policy",
  description: "Creates or updates a versioned Seigen policy artifact with CUE-defined hard limits and immutability rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    version: reqStr(),
    baselineDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLintSeigenConstraints = defineCreateObjectAction({
  objectType: objLintViolation,
  apiName: "lint-seigen-constraints",
  displayName: "Lint Seigen Constraints",
  description: "Runs the CUE linter against a policy artifact and records any detected violations as LintViolation objects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    message: reqStr(),
    detectedAt: reqTs(),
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
  description: "Marks a lint violation as resolved and records the DID actor responsible for the resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    message: reqStr(),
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
  description: "Registers a new DID actor for constraint governance operations with a specified role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    displayName: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPersistPolicyToGraph = defineCreateObjectAction({
  objectType: objGraphPersistenceRecord,
  apiName: "persist-policy-to-graph",
  displayName: "Persist Policy to Graph",
  description: "Executes a Cypher upsert template to persist a policy artifact into graph storage and records the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cypherTemplate: reqStr(),
    persistedAt: reqTs(),
    success: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
