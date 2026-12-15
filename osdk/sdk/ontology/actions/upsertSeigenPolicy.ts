import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace upsertSeigenPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baselineDate: {
      displayName: 'BaselineDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    product: {
      displayName: 'Product';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provider: {
      displayName: 'Provider';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a versioned policy artifact in graph storage using the Cypher upsert template, enforcing immutability on locked versions.
   */
  export interface Params {
    readonly baselineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly product?: ActionParam.PrimitiveType<'string'> | null;

    readonly provider: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a versioned policy artifact in graph storage using the Cypher upsert template, enforcing immutability on locked versions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: upsertSeigenPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<upsertSeigenPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a versioned policy artifact in graph storage using the Cypher upsert template, enforcing immutability on locked versions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [baselineDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} [product]
 * @param {ActionParam.PrimitiveType<"string">} provider
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface upsertSeigenPolicy extends ActionDefinition<upsertSeigenPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'upsertSeigenPolicy';
    description: 'Creates or updates a versioned policy artifact in graph storage using the Cypher upsert template, enforcing immutability on locked versions.';
    displayName: 'Upsert Seigen Policy';
    modifiedEntities: {
      SeigenPolicyArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: upsertSeigenPolicy.ParamsDefinition;
    rid: 'ri.action.upsert-seigen-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upsert-seigen-policy';

    signatures: upsertSeigenPolicy.Signatures;
  };
  apiName: 'upsertSeigenPolicy';
  type: 'action';
  unsanitizedApiName: 'upsert-seigen-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const upsertSeigenPolicy: upsertSeigenPolicy = {
  apiName: 'upsertSeigenPolicy',
  type: 'action',
  unsanitizedApiName: 'upsert-seigen-policy',
  osdkMetadata: $osdkMetadata,
};
