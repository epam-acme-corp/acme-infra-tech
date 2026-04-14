import * as azure from "@pulumi/azure-native";
import { hubResourceGroupName, hubVnetId, hubVnetName, names } from "./config";
import { vnet } from "./network";
import { resourceGroup } from "./resourceGroup";

export const spokeToHubPeering = new azure.network.VirtualNetworkPeering("peer-acme-tech-to-hub", {
  resourceGroupName: resourceGroup.name,
  virtualNetworkName: vnet.name,
  virtualNetworkPeeringName: "peer-acme-tech-to-hub",
  remoteVirtualNetwork: {
    id: hubVnetId,
  },
  allowVirtualNetworkAccess: true,
  allowForwardedTraffic: true,
  allowGatewayTransit: false,
  useRemoteGateways: false,
});

export const hubToSpokePeering = new azure.network.VirtualNetworkPeering("peer-hub-to-acme-tech", {
  resourceGroupName: hubResourceGroupName,
  virtualNetworkName: hubVnetName,
  virtualNetworkPeeringName: "peer-hub-to-acme-tech",
  remoteVirtualNetwork: {
    id: vnet.id,
  },
  allowVirtualNetworkAccess: true,
  allowForwardedTraffic: true,
  allowGatewayTransit: false,
  useRemoteGateways: false,
}, { dependsOn: [spokeToHubPeering] });

export const peeringOutput = {
  spokeVnetName: names.vnet,
  hubVnetName,
};

