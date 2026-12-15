export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seigen-cue" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seigen-cue-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seigencueconstraintgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeigenCue" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seigen Constraint Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for DID-actor-driven constraint governance over Cloudflare Pipelines policy artifacts, enforcing CUE-defined hard limits and immutability rules persisted in graph storage." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seigen-cue-constraint-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeigenPolicyArtifact": "entityId",
  "SeigenDidActor": "entityId",
  "ConstraintRule": "entityId",
  "GraphPersistenceRecord": "entityId",
  "LintViolation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "upsert-seigen-policy": {
    "objectType": "SeigenPolicyArtifact",
    "primaryKey": "entityId"
  },
  "lint-seigen-constraints": {
    "objectType": "ConstraintRule",
    "primaryKey": "entityId"
  },
  "resolve-lint-violation": {
    "objectType": "LintViolation",
    "primaryKey": "entityId"
  },
  "register-did-actor": {
    "objectType": "SeigenDidActor",
    "primaryKey": "entityId"
  },
  "read-graph-policy": {
    "objectType": "GraphPersistenceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
