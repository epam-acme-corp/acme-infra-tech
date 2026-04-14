import * as azure from "@pulumi/azure-native";
import { names, subnetCidrs, tags, vnetCidr } from "./config";
import { resourceGroup } from "./resourceGroup";

export const vnet = new azure.network.VirtualNetwork(names.vnet, {
  virtualNetworkName: names.vnet,
  resourceGroupName: resourceGroup.name,
  location: resourceGroup.location,
  addressSpace: {
    addressPrefixes: [vnetCidr],
  },
  tags,
});

export const snetAksSystem = new azure.network.Subnet("snet-aks-system", {
  subnetName: "snet-aks-system",
  resourceGroupName: resourceGroup.name,
  virtualNetworkName: vnet.name,
  addressPrefix: subnetCidrs.aksSystem,
});

export const snetAksWorkload = new azure.network.Subnet("snet-aks-workload", {
  subnetName: "snet-aks-workload",
  resourceGroupName: resourceGroup.name,
  virtualNetworkName: vnet.name,
  addressPrefix: subnetCidrs.aksWorkload,
});

export const snetDatabases = new azure.network.Subnet("snet-databases", {
  subnetName: "snet-databases",
  resourceGroupName: resourceGroup.name,
  virtualNetworkName: vnet.name,
  addressPrefix: subnetCidrs.databases,
  serviceEndpoints: [{ service: "Microsoft.AzureCosmosDB" }],
});

export const snetPrivateEndpoints = new azure.network.Subnet("snet-private-endpoints", {
  subnetName: "snet-private-endpoints",
  resourceGroupName: resourceGroup.name,
  virtualNetworkName: vnet.name,
  addressPrefix: subnetCidrs.privateEndpoints,
  privateEndpointNetworkPolicies: "Disabled",
});

