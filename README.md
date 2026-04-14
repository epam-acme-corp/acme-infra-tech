# acme-infra-tech

Acme Tech Platform Spoke Infrastructure with Pulumi TypeScript.

## Provisioned scope

- Resource Group: `rg-acme-tech-prod`
- VNet: `10.7.0.0/16`
  - `snet-aks-system` → `10.7.0.0/22`
  - `snet-aks-workload` → `10.7.4.0/22`
  - `snet-databases` → `10.7.16.0/24`
  - `snet-private-endpoints` → `10.7.17.0/24`
- VNet peering with hub (`acme-infra-hub`)
- AKS: `aks-acme-tech-prod`
  - Kubernetes `1.30`
  - Azure CNI Overlay
  - Workload Identity + OIDC issuer
  - Azure Linux node pools
  - System pool `Standard_D4s_v5` (2-5)
  - Workload pool `Standard_D8s_v5` (3-8)
- Kubernetes namespaces:
  - `github-runners`
  - `observability`
  - `infra-platform`
- Cosmos DB account: `cosmos-acme-tech-platform-prod`
- Managed identities:
  - `id-acme-tech-runners`
  - `id-acme-tech-observability`
  - `id-acme-tech-infra-platform`

## Documented (not provisioned in this repo)

- Identity Hub (Entra ID)
- API Gateway (Azure API Management)
- Developer Experience Platform (GitHub Copilot + internal tools)
- Data & AI Platform (Azure AI Search + Azure OpenAI + Snowflake)
- GitHub Enterprise Governance (GitHub Enterprise Cloud)

## Usage

```bash
npm install
npx tsc --noEmit
pulumi stack select prod
pulumi preview --diff
```

## Required configuration

`Pulumi.prod.yaml` includes default values and placeholder `hubVnetId`. Replace the hub VNet ID with the real value before preview/apply.

## State Management

This repository stores Pulumi state in Azure Blob Storage using:

```yaml
backend:
  url: azblob://pulumi-state
```

Initial backend provisioning is managed in `epam-acme-corp/acme-infra-bootstrap`.

Set this environment variable in local shells and CI:

```bash
export AZURE_STORAGE_ACCOUNT=stacmestateprod
```
