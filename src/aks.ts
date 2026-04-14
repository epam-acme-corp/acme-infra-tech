import * as azure from "@pulumi/azure-native";
import { names, tags } from "./config";
import { snetAksSystem, snetAksWorkload } from "./network";
import { resourceGroup } from "./resourceGroup";

export const aksCluster = new azure.containerservice.ManagedCluster(names.aks, {
  resourceName: names.aks,
  resourceGroupName: resourceGroup.name,
  location: resourceGroup.location,
  kubernetesVersion: "1.30.0",
  dnsPrefix: "acme-tech-prod",
  identity: {
    type: "SystemAssigned",
  },
  networkProfile: {
    networkPlugin: "azure",
    networkPluginMode: "overlay",
    networkPolicy: "azure",
    serviceCidr: "10.200.0.0/16",
    dnsServiceIP: "10.200.0.10",
    podCidr: "10.201.0.0/16",
    outboundType: "loadBalancer",
  },
  oidcIssuerProfile: {
    enabled: true,
  },
  securityProfile: {
    workloadIdentity: {
      enabled: true,
    },
  },
  agentPoolProfiles: [
    {
      name: "system",
      mode: "System",
      vmSize: "Standard_D4s_v5",
      osType: "Linux",
      osSKU: "AzureLinux",
      type: "VirtualMachineScaleSets",
      count: 2,
      enableAutoScaling: true,
      minCount: 2,
      maxCount: 5,
      vnetSubnetID: snetAksSystem.id,
    },
    {
      name: "workload",
      mode: "User",
      vmSize: "Standard_D8s_v5",
      osType: "Linux",
      osSKU: "AzureLinux",
      type: "VirtualMachineScaleSets",
      count: 3,
      enableAutoScaling: true,
      minCount: 3,
      maxCount: 8,
      vnetSubnetID: snetAksWorkload.id,
    },
  ],
  sku: {
    name: "Base",
    tier: "Standard",
  },
  tags,
});

const clusterCreds = azure.containerservice.listManagedClusterUserCredentialsOutput({
  resourceGroupName: resourceGroup.name,
  resourceName: aksCluster.name,
});

export const kubeconfig = clusterCreds.kubeconfigs[0].value.apply((enc) =>
  Buffer.from(enc, "base64").toString(),
);

