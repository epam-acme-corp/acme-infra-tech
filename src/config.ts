import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config();
const azureConfig = new pulumi.Config("azure-native");

export const environment = config.get("environment") ?? "prod";
export const location = azureConfig.get("location") ?? "eastus";
export const vnetCidr = config.get("vnetCidr") ?? "10.7.0.0/16";

export const hubResourceGroupName = config.get("hubResourceGroupName") ?? "rg-acme-hub-prod";
export const hubVnetName = config.get("hubVnetName") ?? "vnet-acme-hub-prod";
const subscriptionId =
  azureConfig.get("subscriptionId") ??
  process.env.ARM_SUBSCRIPTION_ID ??
  "00000000-0000-0000-0000-000000000000";
export const hubVnetId =
  config.get("hubVnetId") ??
  `/subscriptions/${subscriptionId}/resourceGroups/${hubResourceGroupName}/providers/Microsoft.Network/virtualNetworks/${hubVnetName}`;
export const hubFirewallPrivateIp = config.get("hubFirewallPrivateIp") ?? "10.0.1.4";
export const hubAcrResourceId =
  config.get("hubAcrResourceId") ??
  `/subscriptions/${subscriptionId}/resourceGroups/${hubResourceGroupName}/providers/Microsoft.ContainerRegistry/registries/acracmehubprod`;
export const hubKeyVaultUri = config.get("hubKeyVaultUri") ?? "https://kv-acme-hub-prod.vault.azure.net/";
export const opcoPlatformGroupObjectId = config.get("opcoPlatformGroupObjectId") ?? "11111111-1111-1111-1111-111111111111";
export const opcoReadOnlyGroupObjectId = config.get("opcoReadOnlyGroupObjectId") ?? "22222222-2222-2222-2222-222222222222";
export const namespaceUserGroupObjectIds = config.getObject<Record<string, string>>("namespaceUserGroupObjectIds") ?? {};

export const tags = {
  environment,
  managedBy: "pulumi",
  organization: "acme-corp",
  scope: "tech-platform-spoke",
};

export const names = {
  resourceGroup: `rg-acme-tech-${environment}`,
  vnet: `vnet-acme-tech-${environment}`,
  aks: "aks-acme-tech-prod",
  cosmos: "cosmos-acme-tech-platform-prod",
  cosmosSqlDb: "platformmetadata",
};

export const subnetCidrs = {
  aksSystem: "10.7.0.0/22",
  aksWorkload: "10.7.4.0/22",
  databases: "10.7.16.0/24",
  privateEndpoints: "10.7.17.0/24",
};

export const namespaceNames = ["github-runners", "observability", "infra-platform"] as const;
export const databasePrivateEndpointCidrs = [subnetCidrs.privateEndpoints];
export const databaseEgressPorts = [443];
