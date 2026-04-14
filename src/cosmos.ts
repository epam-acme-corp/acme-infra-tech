import * as azure from "@pulumi/azure-native";
import { names, tags } from "./config";
import { snetDatabases } from "./network";
import { resourceGroup } from "./resourceGroup";

export const cosmosAccount = new azure.documentdb.DatabaseAccount(names.cosmos, {
  accountName: names.cosmos,
  resourceGroupName: resourceGroup.name,
  location: resourceGroup.location,
  locations: [
    {
      locationName: resourceGroup.location,
      failoverPriority: 0,
      isZoneRedundant: false,
    },
  ],
  kind: "GlobalDocumentDB",
  databaseAccountOfferType: "Standard",
  consistencyPolicy: {
    defaultConsistencyLevel: "Session",
  },
  disableKeyBasedMetadataWriteAccess: true,
  minimalTlsVersion: "Tls12",
  publicNetworkAccess: "Disabled",
  isVirtualNetworkFilterEnabled: true,
  virtualNetworkRules: [
    {
      id: snetDatabases.id,
      ignoreMissingVNetServiceEndpoint: false,
    },
  ],
  tags,
});

export const cosmosSqlDatabase = new azure.documentdb.SqlResourceSqlDatabase(names.cosmosSqlDb, {
  accountName: cosmosAccount.name,
  resourceGroupName: resourceGroup.name,
  databaseName: names.cosmosSqlDb,
  resource: {
    id: names.cosmosSqlDb,
  },
  options: {
    autoscaleSettings: {
      maxThroughput: 1000,
    },
  },
});

