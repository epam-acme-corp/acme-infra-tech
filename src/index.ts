import { aksCluster } from "./aks";
import { cosmosAccount, cosmosSqlDatabase } from "./cosmos";
import { infraPlatformIdentity, observabilityIdentity, runnersIdentity } from "./identities";
import "./ingress";
import "./networkPolicies";
import "./rbac";
import { snetAksSystem, snetAksWorkload, snetDatabases, snetPrivateEndpoints, vnet } from "./network";
import { hubToSpokePeering, spokeToHubPeering } from "./peering";
import { resourceGroup } from "./resourceGroup";
import { namespaces } from "./k8s";

export const resourceGroupName = resourceGroup.name;
export const vnetId = vnet.id;
export const subnetIds = {
  aksSystem: snetAksSystem.id,
  aksWorkload: snetAksWorkload.id,
  databases: snetDatabases.id,
  privateEndpoints: snetPrivateEndpoints.id,
};

export const aksName = aksCluster.name;
export const aksOidcIssuerUrl = aksCluster.oidcIssuerProfile.apply((profile) => profile?.issuerURL);

export const namespaceList = namespaces.map((ns) => ns.metadata.name);

export const cosmosAccountName = cosmosAccount.name;
export const cosmosSqlDatabaseName = cosmosSqlDatabase.name;

export const managedIdentityPrincipalIds = {
  runners: runnersIdentity.principalId,
  observability: observabilityIdentity.principalId,
  infraPlatform: infraPlatformIdentity.principalId,
};

export const vnetPeeringIds = {
  spokeToHub: spokeToHubPeering.id,
  hubToSpoke: hubToSpokePeering.id,
};
