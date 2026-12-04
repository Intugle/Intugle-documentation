---
id: sandbox-storage
title: Sandbox & Storage
sidebar_position: 4
---

# Sandbox & Storage {#sandbox--storage}

The **Sandbox & Storage** tab (`/profile/runtime`) lets workspace administrators configure the code-execution sandbox backend and artifact storage location for the active workspace. This tab is available for all workspace compute engine types.

<!-- Screenshot: Workspace Settings — Sandbox & Storage configuration form -->

## Overview & Prerequisites

- **Workspace Administrators** and **Platform Administrators** can view and update Sandbox & Storage settings for a workspace.
- **Platform Administrators** can also configure global defaults for **newly created** workspaces in the Admin Control Center (`/admin` → **Default Sandbox & Storage**). Changing global defaults only affects future workspaces and does not modify existing workspaces.
- Internal cluster parameters (such as Kubernetes namespaces and shared PVC names) are managed by platform operations and are not exposed in workspace settings.

## Supported Combinations

| Sandbox Backend | App-Managed NFS (`app_nfs`) | Azure Blob Storage (`azure_blob`) | ADLS Gen2 / HNS (`adls_gen2`) |
|---|:---:|:---:|:---:|
| **OpenShell** (`openshell`) | Supported | Supported | Supported |
| **Microsandbox** (`microsandbox`) | Supported | Not supported | Not supported |

- **Azure Blob Storage** and **ADLS Gen2** require **OpenShell** because remote Azure storage is dynamically mounted into Kubernetes sandbox pods via the Azure Blob CSI driver.
- **Microsandbox** supports **App-Managed NFS** only.
- Selecting an incompatible combination is prevented in the UI and rejected by the API (`HTTP 422`).

## Azure Storage Configuration & SAS Permissions

When selecting **Azure Blob Storage** or **ADLS Gen2 (HNS)**, provide the following fields:

| Field | Required | Notes |
|---|:---:|---|
| **Storage Account Name** | Yes | Name of your Azure Storage account. |
| **Container / Filesystem Name** | Yes | Blob container name (for `azure_blob`) or ADLS Gen2 filesystem name (for `adls_gen2`). |
| **Base Prefix** | Yes | Non-empty folder prefix inside the container (for example, `prod/workspace-a`). Leading and trailing `/` characters are trimmed automatically. Must not be empty, `/`, or contain `..`, `.`, `//`, or backslashes. |
| **SAS Token** | Yes (optional on edit for the same location) | Container-scoped SAS token. Leave blank when editing an existing workspace to keep the currently saved token for the same Azure location. |
| **Endpoint Suffix** | No | Defaults to `core.windows.net`. Override for sovereign or custom Azure clouds. |

Required container-scoped SAS permissions:
- **Azure Blob Storage (`azure_blob`)**: `sp=racwdl` (Read, Add, Create, Write, Delete, List).
- **ADLS Gen2 (`adls_gen2`)**: `sp=racwdlme` (Read, Add, Create, Write, Delete, List, Move, Execute). Move (`m`) permission is required for atomic file renames.

## Testing the Connection

Click **Test Connection** before saving (or during workspace creation / import). Intugle writes a temporary probe object under `<base_prefix>/_intugle_connection_test/<uuid>/` and verifies:
1. **Write** — uploads a probe file.
2. **List** — lists the probe directory to confirm `List` (`l`) permission.
3. **Read** — downloads and verifies the probe contents.
4. **Rename** *(ADLS Gen2 only)* — directly invokes the Data Lake rename operation to confirm `Move` (`m`) permission.
5. **Delete** — removes the temporary probe file and directory.

## Rotating a SAS Token

To rotate an expiring SAS token on the **same** Azure storage type, storage account, container/filesystem, and normalized base prefix:
1. Enter the new SAS token in **Sandbox & Storage** and click **Test Connection** (optional — the API also validates automatically on save).
2. Click **Save Settings**.

No background migration runs for a SAS-only rotation. The new token is saved in HashiCorp Vault, active caches across platform services are invalidated immediately, and running OpenShell sandboxes automatically refresh their mount credentials.

## Async Storage Migration

When you change the **Artifact Storage** type (for example, `app_nfs` → `adls_gen2` or `azure_blob` → `app_nfs`) or change the Azure **account**, **container/filesystem**, **base prefix**, or **endpoint suffix**, Intugle runs an asynchronous background migration:

1. **Pre-flight validation**: Target Azure credentials (if applicable) are tested before the migration begins.
2. **Zero-downtime copy**: Your existing storage stays active while all workspace thread artifacts, deployed ChatApp thread artifacts (across all deployed versions), and cache snapshots are copied to the target storage.
3. **Delta catch-up**: A second pass copies any files created or modified in the source storage while the initial copy was running.
4. **Atomic cutover**: Credentials and active settings switch atomically once the copy completes, and all services immediately switch to the new storage.
5. **Source preservation**: Files in your previous storage are **never deleted** by Intugle.
6. **Edit lock & failure recovery**: All Sandbox & Storage edits are locked while a migration is `migrating` or `failed`. If a migration fails or times out, your previous storage remains active and you can either **Retry Migration** or **Cancel Migration** to unlock settings.

## Workspace Creation & Workspace Import

If your platform administrator has set the global default storage to **Azure Blob Storage** or **ADLS Gen2**, you will be prompted to enter and test Azure storage credentials directly inside the **Create Workspace** dialog, the workspace selector page (`/select-workspace`), and the **Import Workspace** wizard.

:::info Security & Privacy
- Azure SAS tokens are stored exclusively in **HashiCorp Vault**. They are never stored in the application database, never returned by API read endpoints, and never included in Workspace Export `.zip` archives.
:::

## Limitations & FAQ

- **Can I switch from OpenShell + Azure storage directly to Microsandbox + App NFS?**
  Yes. Change **Sandbox Backend** to `Microsandbox` (which automatically sets **Artifact Storage** to `App-Managed NFS`) and save. Intugle migrates your artifacts back to App-Managed NFS before switching the sandbox backend.
- **Does changing global defaults in `/admin` migrate existing workspaces?**
  No. Global defaults apply only to newly created workspaces. Existing workspaces keep their configured settings until an admin updates them in **Sandbox & Storage**.
- **Why did my ADLS Gen2 connection test fail on the Rename check?**
  Your SAS token is missing the Move (`m`) permission (or Hierarchical Namespace is not enabled on the storage account). Generate a container SAS token with `sp=racwdlme` (or switch to `azure_blob` for flat non-HNS storage accounts).
- **Will my old files be deleted after migration completes?**
  No. Intugle leaves all files in the previous storage intact so you can verify or archive them on your own schedule.
