---
id: sandbox-storage
title: Artifact Storage
sidebar_position: 4
---

# Artifact Storage {#artifact-storage}

The **Artifact Storage** page (`/profile/runtime`) lets workspace administrators configure the artifact storage location for the active workspace. This page is available for all workspace compute engine types.

<!-- Screenshot: Workspace Settings — Artifact Storage configuration form -->

## Overview & Prerequisites

- **Workspace Administrators** and **Platform Administrators** can view and update artifact storage settings for a workspace.
- **Platform Administrators** can also configure global defaults for **newly created** workspaces in the Admin Control Center (`/admin` → **Default Artifact Storage**). Changing global defaults only affects future workspaces and does not modify existing workspaces.
- Internal cluster parameters (such as Kubernetes namespaces and shared PVC names) are managed by platform operations and are not exposed in workspace settings.

## AWS S3 & S3-Compatible Storage Configuration {#aws-s3-storage}

When selecting **AWS S3 / S3-Compatible (`aws_s3`)**, provide the following fields:

| Field | Required | Notes |
|---|:---:|---|
| **Bucket Name** | Yes | Target S3 bucket name. |
| **Region** | Yes | AWS region (defaults to `us-east-1`; for S3-compatible stores such as MinIO or StorageGRID, use the configured region or `us-east-1`). |
| **Base Prefix** | Yes | Non-empty folder prefix inside the bucket (for example, `prod/workspace-a`). Leading and trailing `/` characters are trimmed automatically. Must not be empty, `/`, or contain `..`, `.`, `//`, or backslashes. |
| **Access Key ID** | Yes (optional on edit for the same location) | IAM or S3-compatible access key ID. Leave blank when editing an existing workspace at the same location to keep saved credentials. |
| **Secret Access Key** | Yes (optional on edit for the same location) | Stored only in HashiCorp Vault; never stored in Postgres or returned in API responses. |
| **Custom Endpoint URL** *(Advanced)* | No | Optional `http://` or `https://` endpoint for S3-compatible stores (**MinIO**, **NetApp StorageGRID**, **Ceph**, **Cloudflare R2**, **OCI Object Storage**). |
| **Addressing Style** *(Advanced)* | No | `auto` (default), `path` (recommended for MinIO / StorageGRID), or `virtual`. |
| **Session Token** *(Advanced)* | No | Optional temporary AWS STS session token. |

- **Sandbox compatibility (Active Storage)**: Active `aws_s3` storage requires the **Host** sandbox backend. For **Cached Question Export Storage**, `aws_s3` works with any sandbox backend.
- **Required IAM permissions**: `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject`, and `s3:ListBucket` scoped to the bucket and `<base_prefix>/*`.

## Google Cloud Storage (GCS) Configuration {#gcs-storage}

When selecting **Google Cloud Storage (`gcs`)**, provide the following fields:

| Field | Required | Notes |
|---|:---:|---|
| **Bucket Name** | Yes | Target GCS bucket name. |
| **Project ID** | No | Optional GCP project ID. If omitted, it is automatically detected from the Service Account JSON key. |
| **Base Prefix** | Yes | Non-empty folder prefix inside the bucket (for example, `prod/workspace-a`). Leading and trailing `/` characters are trimmed automatically. Must not be empty, `/`, or contain `..`, `.`, `//`, or backslashes. |
| **Service Account JSON Key** | Yes (optional on edit for the same location) | Paste or upload the GCP Service Account JSON key (`"type": "service_account"`). Stored encrypted in HashiCorp Vault, parsed strictly in-memory (never written to disk), and never returned in API responses. Leave blank when editing an existing workspace at the same location to keep saved credentials. |

- **Sandbox compatibility (Active Storage)**: Active `gcs` storage requires the **Host** sandbox backend. For **Cached Question Export Storage**, `gcs` works with any sandbox backend.
- **Required IAM permissions**: `storage.objects.get`, `storage.objects.create`, `storage.objects.delete`, and `storage.objects.list` on the target bucket (for example, the **Storage Object Admin** role scoped to the bucket).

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
1. Enter the new SAS token in **Artifact Storage** and click **Test Connection** (optional — the API also validates automatically on save).
2. Click **Save Settings**.

No background migration runs for a SAS-only rotation. The new token is saved in HashiCorp Vault, and active caches across platform services are invalidated immediately.

## Async Storage Migration

When you change the **Artifact Storage** type (for example, `app_nfs` → `adls_gen2` or `azure_blob` → `app_nfs`) or change the Azure **account**, **container/filesystem**, **base prefix**, or **endpoint suffix**, Intugle runs an asynchronous background migration:

1. **Pre-flight validation**: Target Azure credentials (if applicable) are tested before the migration begins.
2. **Zero-downtime copy**: Your existing storage stays active while all workspace thread artifacts, deployed ChatApp thread artifacts (across all deployed versions), and cache snapshots are copied to the target storage.
3. **Delta catch-up**: A second pass copies any files created or modified in the source storage while the initial copy was running.
4. **Atomic cutover**: Credentials and active settings switch atomically once the copy completes, and all services immediately switch to the new storage.
5. **Source preservation**: Files in your previous storage are **never deleted** by Intugle.
6. **Edit lock & failure recovery**: All artifact storage edits are locked while a migration is `migrating` or `failed`. If a migration fails or times out, your previous storage remains active and you can either **Retry Migration** or **Cancel Migration** to unlock settings.

## Workspace Creation & Workspace Import

If your platform administrator has set the global default storage to **Azure Blob Storage** or **ADLS Gen2**, you will be prompted to enter and test Azure storage credentials directly inside the **Create Workspace** dialog, the workspace selector page (`/select-workspace`), and the **Import Workspace** wizard.

## Cached Question Export Storage

This feature provides a separate cloud storage location for cached question snapshots.
It does not change active artifact storage.
Availability depends on the API, jobhandler, and UI versions installed in your
environment; confirm support with your administrator.
Workspace administrators and platform administrators can configure it in the
**Cached Question Export Storage** card at `/profile/runtime`.

### Choose a Global Export Default

Platform administrators can open `/admin` and select **Default Export Storage**.
Choose App-Managed NFS, Azure Blob Storage, or ADLS Gen2. This default is independent
of active storage. Existing workspaces keep their settings.

With a cloud export default, **Create Workspace** and **Import Workspace** show a
collapsed **Cached Question Export Storage (optional)** section. Expand it to enter
destination export credentials. Leave all credentials empty to use App-Managed NFS.
Partially entered credentials must be completed or cleared before submission.
Import uses the source export location in the uploaded ZIP to copy existing artifacts;
this optional section configures the destination workspace's future exports.

### Configure Export Storage

1. Open Workspace Settings → **Artifact Storage**.
2. In **Cached Question Export Storage**, choose Azure Blob Storage or ADLS Gen2.
3. Enter an account, container/filesystem, base prefix, and SAS token. Use a location
   that does not overlap active storage.
4. Click **Test Connection**. On edits at the saved location, a blank SAS token tests
   the saved export credential, not the active storage credential.
5. Click **Save Export Storage**.

<!-- Screenshot: Cached Question Export Storage card with cloud fields and sync status -->

The API equivalent is `PUT /api/v3/subscriptions/{subscription_id}/runtime-settings/export-storage`.
Connection tests use `POST /api/v3/subscriptions/runtime-settings/test-connection` with `purpose="export"`.

The save request uses the provider-agnostic envelope `storage_type`, `storage_config` (non-secret metadata such as `account_name`/`container_name`/`base_prefix` for Azure, `bucket_name`/`region`/`base_prefix`/`endpoint_url`/`addressing_style` for S3, or `bucket_name`/`base_prefix`/`project_id` for GCS), and `storage_credentials` (`sas_token` for Azure, `aws_access_key_id`/`aws_secret_access_key`/`aws_session_token` for S3, or `service_account_json` for GCS).
When active and export storage target the same cloud account/bucket (and endpoint for S3), equal or parent/child prefixes return HTTP `422`.
For example, use active prefix `workspace-data/team-a` and export prefix `exports/team-a`.

Create and import requests can include optional `export_artifact_storage` credentials with `storage_type`, `config`, and `credentials`.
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

- **Does saving export storage move active files?**
  No. It copies cached question snapshots to the export location.
- **Can I edit export storage during synchronization?**
  No. Wait for the run to finish before changing the location or credentials.
- **Does a successful workspace export confirm that all artifacts were copied?**
  No. Export does not synchronize or package artifact files. Check synchronization
  status and any export warning before transferring the archive.
- **Where do I monitor imported cached artifacts?**
  Open **Post-Import Setup Status** and check **Cached Question Artifacts**. See
  [Background Cached Artifact Copy](../profile/workspace-lifecycle/import-export.md#background-cached-artifact-copy)
  for same-environment, cross-environment, skipped-copy, and retry behavior.

:::info Security & Privacy
- Azure SAS tokens are stored in **HashiCorp Vault**, not the application database.
  Runtime settings and progress responses do not return token values. Workspace
  export ZIPs include source cloud export credentials for artifact transfer; handle
  archives securely and delete them when no longer needed.
:::

## Limitations & FAQ

- **Does changing global defaults in `/admin` migrate existing workspaces?**
  No. Global defaults apply only to newly created workspaces. Existing workspaces keep their configured settings until an admin updates them in **Artifact Storage**.
- **Why did my ADLS Gen2 connection test fail on the Rename check?**
  Your SAS token is missing the Move (`m`) permission (or Hierarchical Namespace is not enabled on the storage account). Generate a container SAS token with `sp=racwdlme` (or switch to `azure_blob` for flat non-HNS storage accounts).
- **Will my old files be deleted after migration completes?**
  No. Intugle leaves all files in the previous storage intact so you can verify or archive them on your own schedule.
