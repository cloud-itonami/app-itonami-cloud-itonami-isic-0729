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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0729 under ADR-2608130100 and ADR-0093.",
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

export const objOreProductionRecord = defineObject({
  apiName: "OreProductionRecord",
  displayName: "Ore Production Record",
  pluralDisplayName: "Ore Production Records",
  description: "An immutable record of ore output from a mining operation, capturing commodity type, grade, and tonnage for copper, lithium, nickel, cobalt, or rare-earth elements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commodityType: str(),
    gradePercent: dbl(),
    tonnage: dbl(),
    loggedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance window for mining equipment, tracking planned and completed work orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isCompleted: bool(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged surface mine-safety concern that always escalates to human specialists; never auto-resolved by the LLM advisor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCategory: str(),
    severity: int(),
    reportedAt: ts(),
    isEscalated: bool(),
    locationRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound ore shipment coordination record tracking logistics from mine site to processing or export destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destination: str(),
    commodityType: str(),
    estimatedWeight: dbl(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A compliance directive issued by the Non-Ferrous Ore Governor enforcing domain rules on LLM-proposed operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    rationale: str(),
    issuedAt: ts(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable entry in the audit ledger recording every governance decision and operation coordination event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductionRecordForShipment = defineLink({
  apiName: "productionRecordForShipment",
  one: {
    object: objOreProductionRecord,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceProductionRecords",
      displayName: "sourceProductionRecords",
      pluralDisplayName: "sourceProductionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceForEquipment = defineLink({
  apiName: "maintenanceForEquipment",
  one: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "productionRecords",
      displayName: "productionRecords",
      pluralDisplayName: "productionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreProductionRecord,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernEscalatedBy = defineLink({
  apiName: "safetyConcernEscalatedBy",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "governorDirectives",
      displayName: "governorDirectives",
      pluralDisplayName: "governorDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDirective,
    metadata: {
      apiName: "sourceSafetyConcerns",
      displayName: "sourceSafetyConcerns",
      pluralDisplayName: "sourceSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectiveRecordedInLedger = defineLink({
  apiName: "directiveRecordedInLedger",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDirective",
      displayName: "sourceDirective",
      pluralDisplayName: "sourceDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentTrackedByConcern = defineLink({
  apiName: "shipmentTrackedByConcern",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedShipments",
      displayName: "relatedShipments",
      pluralDisplayName: "relatedShipments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogOreProduction = defineCreateObjectAction({
  objectType: objOreProductionRecord,
  apiName: "log-ore-production",
  displayName: "Log Ore Production Record",
  description: "Creates a new ore production record capturing commodity type, grade, and tonnage data for non-ferrous metal output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commodityType: reqStr(),
    gradePercent: reqDbl(),
    tonnage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates or updates a maintenance schedule entry for mining equipment with priority and timing parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Registers a surface mine-safety concern that always escalates to human specialists; never auto-resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCategory: reqStr(),
    severity: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateOreShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "coordinate-ore-shipment",
  displayName: "Coordinate Ore Shipment",
  description: "Initiates an outbound ore shipment coordination linking production records to a destination and dispatch timeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destination: reqStr(),
    commodityType: reqStr(),
    estimatedWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Emits a compliance directive from the Non-Ferrous Ore Governor to approve, reject, escalate, or modify a proposed operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    rationale: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the append-only audit ledger recording a governance or coordination event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
