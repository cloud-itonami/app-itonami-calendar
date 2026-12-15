import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CalendarAttendee } from './CalendarAttendee.js';
import type { CalendarResource } from './CalendarResource.js';
import type { OverlapCheck } from './OverlapCheck.js';
import type { ValidationRule } from './ValidationRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CalendarEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'durationPositive'
    | 'egressPermitted'
    | 'endI64'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isoEnd'
    | 'isoStart'
    | 'startI64'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attendees: CalendarAttendee.ObjectSet;
    readonly parentCheck: $SingleLinkAccessor<OverlapCheck>;
    readonly parentRule: $SingleLinkAccessor<ValidationRule>;
    readonly resources: CalendarResource.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationPositive'
     */
    readonly durationPositive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndI64'
     */
    readonly endI64: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsoEnd'
     */
    readonly isoEnd: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsoStart'
     */
    readonly isoStart: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartI64'
     */
    readonly startI64: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CalendarEvent, CalendarEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CalendarEvent.Props = keyof CalendarEvent.Props,
  > = $Osdk.Instance<CalendarEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CalendarEvent.Props = keyof CalendarEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CalendarEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CalendarEvent';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CalendarEvent.ObjectSet;
    props: CalendarEvent.Props;
    linksType: CalendarEvent.Links;
    strictProps: CalendarEvent.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CalendarEvent';
    description: 'A nominal calendar event with keyword ID, signed-i64 time coordinates, and bounded duration. At most 8 events per bounded profile.';
    displayName: 'Calendar Event';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attendees: $ObjectMetadata.Link<CalendarAttendee, true>;
      parentCheck: $ObjectMetadata.Link<OverlapCheck, false>;
      parentRule: $ObjectMetadata.Link<ValidationRule, false>;
      resources: $ObjectMetadata.Link<CalendarResource, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationPositive'
       */
      durationPositive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndI64'
       */
      endI64: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsoEnd'
       */
      isoEnd: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsoStart'
       */
      isoStart: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartI64'
       */
      startI64: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CalendarEvent';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CalendarEvent = {
  type: 'object',
  apiName: 'CalendarEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CalendarEvent',
  },
} satisfies CalendarEvent & { internalDoNotUseMetadata: { rid: string } } as CalendarEvent;
