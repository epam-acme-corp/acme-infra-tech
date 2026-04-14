import * as azure from "@pulumi/azure-native";
import { environment, tags } from "./config";
import { resourceGroup } from "./resourceGroup";

function createIdentity(name: string) {
  return new azure.managedidentity.UserAssignedIdentity(name, {
    resourceName: name,
    resourceGroupName: resourceGroup.name,
    location: resourceGroup.location,
    tags: {
      ...tags,
      workload: name.replace(`id-acme-tech-`, ""),
      environment,
    },
  });
}

export const runnersIdentity = createIdentity("id-acme-tech-runners");
export const observabilityIdentity = createIdentity("id-acme-tech-observability");
export const infraPlatformIdentity = createIdentity("id-acme-tech-infra-platform");

