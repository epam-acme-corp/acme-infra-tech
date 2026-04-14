import * as k8s from "@pulumi/kubernetes";
import {
  databaseEgressPorts,
  databasePrivateEndpointCidrs,
  hubFirewallPrivateIp,
  namespaceNames,
} from "./config";
import { provider } from "./k8s";

for (const namespace of namespaceNames) {
  new k8s.networking.v1.NetworkPolicy(
    `${namespace}-default-deny`,
    {
      metadata: { name: "default-deny", namespace },
      spec: {
        podSelector: {},
        policyTypes: ["Ingress", "Egress"],
      },
    },
    { provider },
  );

  new k8s.networking.v1.NetworkPolicy(
    `${namespace}-allow-ingress-nginx`,
    {
      metadata: { name: "allow-ingress-nginx", namespace },
      spec: {
        podSelector: {},
        policyTypes: ["Ingress"],
        ingress: [
          {
            from: [
              {
                namespaceSelector: {
                  matchLabels: {
                    "kubernetes.io/metadata.name": "ingress-nginx",
                  },
                },
              },
            ],
          },
        ],
      },
    },
    { provider },
  );

  new k8s.networking.v1.NetworkPolicy(
    `${namespace}-allow-egress-platform`,
    {
      metadata: { name: "allow-egress-platform", namespace },
      spec: {
        podSelector: {},
        policyTypes: ["Egress"],
        egress: [
          {
            to: [
              {
                namespaceSelector: {
                  matchLabels: {
                    "kubernetes.io/metadata.name": "kube-system",
                  },
                },
                podSelector: {
                  matchLabels: {
                    "k8s-app": "kube-dns",
                  },
                },
              },
            ],
            ports: [
              { protocol: "UDP", port: 53 },
              { protocol: "TCP", port: 53 },
            ],
          },
          ...databasePrivateEndpointCidrs.map((cidr) => ({
            to: [{ ipBlock: { cidr } }],
            ports: databaseEgressPorts.map((port) => ({ protocol: "TCP", port })),
          })),
          {
            to: [{ ipBlock: { cidr: `${hubFirewallPrivateIp}/32` } }],
            ports: [{ protocol: "TCP", port: 443 }],
          },
        ],
      },
    },
    { provider },
  );
}
