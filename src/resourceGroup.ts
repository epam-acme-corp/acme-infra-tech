import * as azure from "@pulumi/azure-native";
import { location, names, tags } from "./config";

export const resourceGroup = new azure.resources.ResourceGroup(names.resourceGroup, {
  resourceGroupName: names.resourceGroup,
  location,
  tags,
});

