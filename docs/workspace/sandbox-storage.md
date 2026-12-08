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

## Cached Question Export Storage

This feature provides a separate cloud storage location for cached question snapshots.
It does not change active artifact storage or the sandbox backend.
Workspace administrators and platform administrators can configure it in the
**Cached Question Export Storage** card at `/profile/runtime`. When sandbox controls
are hidden, the page is called **Artifact Storage**; the export card is still available.

### Choose a Global Export Default

Platform administrators can open `/admin` and select **Default Export Storage**.
Choose App-Managed NFS, Azure Blob Storage, or ADLS Gen2. This default is independent
of active storage and the sandbox backend. Existing workspaces keep their settings.

With a cloud export default, **Create Workspace** and **Import Workspace** show a
collapsed **Cached Question Export Storage (optional)** section. Expand it to enter
destination export credentials. Leave all credentials empty to use App-Managed NFS.
Partially entered credentials must be completed or cleared before submission.
Import uses the source export location in the uploaded ZIP to copy existing artifacts;
this optional section configures the destination workspace's future exports.

### Configure Export Storage

1. Open Workspace Settings → **Sandbox & Storage** (or **Artifact Storage**).
2. In **Cached Question Export Storage**, choose Azure Blob Storage or ADLS Gen2.
3. Enter an account, container/filesystem, base prefix, and SAS token. Use a location
   that does not overlap active storage.
4. Click **Test Connection**. On edits at the saved location, a blank SAS token tests
   the saved export credential, not the active storage credential.
5. Click **Save Export Storage**.

<!-- Screenshot: Cached Question Export Storage card with cloud fields and sync status -->

The API equivalent is `PUT /api/v3/subscriptions/{subscription_id}/runtime-settings/export-storage`.
Connection tests use `POST /api/v3/subscriptions/runtime-settings/test-connection` with `purpose="export"`.

The save request uses `storage_type`, `azure_account_name`, `azure_container_name`,
`azure_base_prefix`, `azure_endpoint_suffix`, and `azure_sas_token`.
Use the SAS permissions listed above.
When both locations use Azure, equal or parent/child prefixes in the same account and container return HTTP `422`.
For example, use active prefix `workspace-data/team-a` and export prefix `exports/team-a`.

Create and import requests can include optional `export_artifact_storage` credentials.
Its fields are `storage_type`, `account_name`, `container_name`, `base_prefix`, `endpoint_suffix`, and `sas_token`.
If you omit this section, the new workspace uses `app_nfs` for export storage.
The platform export default does not make these credentials mandatory.

### Monitor and Retry Synchronization

Saving a different cloud export location starts a background synchronization run when cached questions exist.
The worker copies existing snapshots without moving or deleting active artifacts.
The card shows completed/total question counts and the failed count.
You can pause and resume automatic display updates without stopping the copy.
The API exposes the same progress through `export_storage.export_sync`.
Runs finish with `COMPLETED`, `PARTIAL_SUCCESS`, or `ERROR`.
Failed questions do not stop successful questions from copying.

Export storage changes and duplicate retries return HTTP `409` while a synchronization run is `OPEN` or `RUNNING`.
After correcting the storage problem, click **Retry Sync**. The API equivalent is
`POST /api/v3/subscriptions/{subscription_id}/runtime-settings/export-storage/sync/retry`.
The retry copies failed questions only.
If scheduling or storage configuration failed before questions were processed, the retry repeats the previous scope.

Replacing only the SAS token at the same location does not start synchronization.
Resetting `storage_type` to `app_nfs` clears cloud export settings and removes the export secret.
It does not create a second NFS copy.
The system does not delete old cloud export snapshots when the export location changes or is reset.

### Limitations

Synchronization copies snapshots that already exist when the export location changes.
It also copies snapshots after cached question creation and updates.
Wait for synchronization to finish before exporting for cross-environment transfer.
The ZIP includes storage metadata and credentials, not artifact files. The imported
workspace uses a separate background copy job. See
[Workspace Export & Import](../profile/workspace-lifecycle/import-export.md#background-cached-artifact-copy).

### Cached Question Changes

After a cached question save, Intugle copies its active snapshot to cloud export storage in the background.
The save response does not wait for this copy.
The copy preserves empty snapshots and removes export files that are no longer in the active snapshot.
Export write failures produce a warning in service logs and do not fail the cached question save.
After correcting a storage problem, save the question again to request another copy.

Disabling a cached question keeps its snapshots in both storage locations.
Deleting a question removes its active and export snapshots.
Bulk delete and delete-all use the same cleanup behavior.
Export deletion is best effort: if cloud storage is unavailable, an administrator may need to remove remaining files there.
Workspaces with export storage set to `app_nfs` create no additional NFS copies.

### Privacy

Export SAS tokens are stored in a separate Vault secret.
Runtime settings responses contain metadata and `has_sas_token`, not the token value.
Keep request bodies and credentials out of shared logs and screenshots.
The default worker limit is four simultaneous question copies.
Operators can configure `CACHE_ARTIFACTS_COPY_CONCURRENCY` within a limit of one to eight tasks.

### Export Storage FAQ

- **Does export storage require OpenShell?**
  No. Export storage is separate from active storage and is not mounted into the sandbox.
- **Does saving export storage move active files?**
  No. It copies cached question snapshots to the export location.
- **Can I edit export storage during synchronization?**
  No. Wait for the run to finish before changing the location or credentials.

:::info Security & Privacy
- Azure SAS tokens are stored in **HashiCorp Vault**, not the application database.
  Runtime settings and progress responses do not return token values. Workspace
  export ZIPs include source cloud export credentials for artifact transfer; handle
  archives securely and delete them when no longer needed.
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
