import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerValidationRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hostFallback: {
      displayName: 'HostFallback';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kotobaCore: {
      displayName: 'KotobaCore';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleName: {
      displayName: 'RuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throwsOnMissing: {
      displayName: 'ThrowsOnMissing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Register a Kotoba-validated rule with its core artifact path and host fallback configuration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostFallback: ActionParam.PrimitiveType<'boolean'>;

    readonly kotobaCore: ActionParam.PrimitiveType<'string'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly throwsOnMissing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a Kotoba-validated rule with its core artifact path and host fallback configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerValidationRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerValidationRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a Kotoba-validated rule with its core artifact path and host fallback configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hostFallback
 * @param {ActionParam.PrimitiveType<"string">} kotobaCore
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"boolean">} [throwsOnMissing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerValidationRule extends ActionDefinition<registerValidationRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerValidationRule';
    description: 'Register a Kotoba-validated rule with its core artifact path and host fallback configuration.';
    displayName: 'Register Validation Rule';
    modifiedEntities: {
      ValidationRule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerValidationRule.ParamsDefinition;
    rid: 'ri.action.register-validation-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-validation-rule';

    signatures: registerValidationRule.Signatures;
  };
  apiName: 'registerValidationRule';
  type: 'action';
  unsanitizedApiName: 'register-validation-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerValidationRule: registerValidationRule = {
  apiName: 'registerValidationRule',
  type: 'action',
  unsanitizedApiName: 'register-validation-rule',
  osdkMetadata: $osdkMetadata,
};
