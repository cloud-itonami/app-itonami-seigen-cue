<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-seigen-cue — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-seigen-cue-v1`
- **Display Name**: Seigen Constraint Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `seigenCueConstraintGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `seigenCueConstraintGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SeigenPolicyArtifact` (PK: `entityId`) — A versioned CUE policy artifact defining hard limits and immutability rules for a Cloudflare Pipelines product surface.
- `ConstraintRule` (PK: `entityId`) — An individual hard limit or immutability rule extracted from a CUE policy artifact.
- `LintViolation` (PK: `entityId`) — A detected violation of a constraint rule during CUE linting, surfaced as a build error.
- `SeigenDidActor` (PK: `entityId`) — A Decentralized Identifier (DID) actor registered to perform constraint governance operations.
- `GraphPersistenceRecord` (PK: `entityId`) — A record of a Cypher upsert operation that persisted a policy artifact into graph storage.
