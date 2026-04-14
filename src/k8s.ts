import * as k8s from "@pulumi/kubernetes";
import { kubeconfig } from "./aks";
import { namespaceNames } from "./config";

export const provider = new k8s.Provider("aks-provider", {
  kubeconfig,
});

export const namespaces = namespaceNames.map(
  (namespace) =>
    new k8s.core.v1.Namespace(
      namespace,
      {
        metadata: {
          name: namespace,
          labels: {
            "acme.io/platform-domain": "tech",
          },
        },
      },
      { provider },
    ),
);
