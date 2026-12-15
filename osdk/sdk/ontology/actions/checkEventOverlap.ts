import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkEventOverlap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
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
    eventAid: {
      displayName: 'EventAid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventBid: {
      displayName: 'EventBid';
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
    overlaps: {
      displayName: 'Overlaps';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rankedInstants: {
      displayName: 'RankedInstants';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
  };

  /**
   * Execute the Kotoba oracle overlap check between two events, ranking four instants into the guest domain.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventAid: ActionParam.PrimitiveType<'string'>;

    readonly eventBid: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overlaps: ActionParam.PrimitiveType<'boolean'>;

    readonly rankedInstants?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the Kotoba oracle overlap check between two events, ranking four instants into the guest domain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkEventOverlap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkEventOverlap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the Kotoba oracle overlap check between two events, ranking four instants into the guest domain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventAid
 * @param {ActionParam.PrimitiveType<"string">} eventBid
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} overlaps
 * @param {ActionParam.PrimitiveType<"integer">} [rankedInstants]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkEventOverlap extends ActionDefinition<checkEventOverlap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkEventOverlap';
    description: 'Execute the Kotoba oracle overlap check between two events, ranking four instants into the guest domain.';
    displayName: 'Check Event Overlap';
    modifiedEntities: {
      OverlapCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: checkEventOverlap.ParamsDefinition;
    rid: 'ri.action.check-event-overlap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-event-overlap';

    signatures: checkEventOverlap.Signatures;
  };
  apiName: 'checkEventOverlap';
  type: 'action';
  unsanitizedApiName: 'check-event-overlap';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkEventOverlap: checkEventOverlap = {
  apiName: 'checkEventOverlap',
  type: 'action',
  unsanitizedApiName: 'check-event-overlap',
  osdkMetadata: $osdkMetadata,
};
