---
title: Workspace Import/Export
sidebar_position: 1
---

# Workspace Import/Export Guide

## Overview
This guide explains how to export and import workspaces, what data is included in the process, and how different settings affect your newly imported environment.

### Common Use Cases
A primary use case for the import/export functionality is promoting workspaces across environments. For example, you can fully configure and test your workspace in a staging or lower environment, and then export and import it to seamlessly move those configurations into your production environment.

## Exporting a Workspace

**⚠️ IMPORTANT: Commit Your Changes!**
Before exporting, you must ensure that all changes in your semantic layer have been committed. Any uncommitted changes will **NOT** be included in the final export bundle.

To export an existing workspace:
1. Navigate to the **Workspaces** list.
   ![List Workspaces](./export/1_list_workspaces.png)
2. Click the **Three-dots Menu** next to the workspace you want to export.
   ![Three-dots Menu](./export/2_three-dots-menu.png)
3. Select **Export** to open the two-step export dialog:
   - **Step 1 of 2 — Export Workspace - Configure Export Storage:** Review or configure the cached question export storage backend (**App-Managed NFS**, **Azure Blob Storage**, **ADLS Gen2 (HNS)**, **AWS S3 / S3-Compatible**, or **Google Cloud Storage (GCS)**). If you configure or change cloud export storage, click **Save & Migrate** and wait for synchronization to complete, then click **Next**.
   - **Step 2 of 2 — Export Workspace:** Choose optional components to include and click **Start Export** to package and download the workspace ZIP archive.
   ![Exporting workspace data dialog](./export/export-workspace-dialog.png)

## What is Included in the Export?
When you export a workspace, the system captures the following core components:

### Exported Artifacts and Core Configurations
- Workspace settings and subscription details
- Source connections (including credentials)
- Conversation bot configurations
- Execution engine configurations
- Unstructured file metadata
- `semantic_layer` (Contains your data assets, catalogue columns, links, and domains)
- `fewshots` (Your few-shot training examples)
- `prompts` (System and custom prompts)
- `analytics-catalogue` (Custom concepts)
- `universal-instruction`
- `use-case summary`
- Supported ChatApp deployment definitions, dashboard definitions, and widgets from newer archives

### Chat History (Filtered)
To keep the export lightweight and relevant, **general chat history is NOT exported**.
Only user query sessions that are functionally required are included:
- **Cached Questions:** Sessions linked to cached search questions.
- **Data Products:** Sessions linked to generated data products.

## What is NOT Included?
The ZIP does not contain running compute instances, or cached question
artifact binaries. Supported ChatApp, dashboard, and widget definitions can be restored
from newer archives, but their runtime setup is a separate import/deployment step.
Older archives may not contain these definitions.

## Cached Question Export Metadata

**Availability:** The workflow below requires matching API, jobhandler, and UI versions
that support cached artifact export/import. Ask your administrator to confirm support
in your environment before relying on artifact transfer.

Workspace exports include cached question records, including their status, tags,
audit fields, effective dates, and saved messages. Cached question artifact binaries
are not included in the ZIP. Export does not start or wait for artifact synchronization.

If cloud export storage is configured, `manifest.source.export_artifact_storage`
contains its location and SAS token. The manifest also contains the question count,
storage type, latest synchronization status, and any artifact warning.
See [Artifact Storage](../../workspace/sandbox-storage.md) for configuration,
permissions, and synchronization retry instructions.

Before exporting, wait for synchronization to complete successfully. Export can
still finish while synchronization is `OPEN`, `RUNNING`, `PARTIAL_SUCCESS`, or
`ERROR`, but its job status includes a warning that artifacts may be missing.
With `app_nfs` export storage, export succeeds with a warning when cached questions
exist: their artifacts cannot transfer through a cross-environment import.

The import preview API reports `cached_questions_count`,
`has_cloud_export_storage`, and `cache_artifacts_warning`. It warns when the source
is a different or unknown environment and no usable cloud descriptor exists.
Same-environment previews do not show that missing-cloud warning.

### Limitations and Privacy

The export dialog shows cached-artifact warnings while export runs and keeps them
visible after the download starts. The import preview shows warnings before submission.
The post-import status dialog shows **Cached Question Artifacts** progress and retry.
The ZIP contains credentials, including the export SAS token. Transfer it securely,
limit access to authorized administrators, and delete it when it is no longer needed.
The preview response and export job status do not expose the export SAS token.
If the configured export credential is missing or unreadable, export stops with a
safe error; update export storage credentials and try again.

### FAQ

**Does a successful export mean all cached question artifacts are ready?**
No. Check the artifact warning and synchronization status before you transfer the ZIP.

**Does export test storage access or copy artifacts?**
No. It reads configuration and the saved credential only. An expired SAS token or
unavailable cloud location must be corrected through the storage connection test.

### Cached Question Import Records

Import restores cached question status, tags, audit fields, effective dates, and
saved checkpoint messages. For older archives without these fields, questions use
the legacy enabled status and empty tag lists. Null status also uses enabled status.
Audit fields retain the recorded user names. Questions without a restored parent
session or query are skipped.

The importer changes supported legacy host paths in saved messages to `/artifacts/...`.
Already-canonical paths remain unchanged. If a checkpoint cannot be parsed or safely
serialized, its original bytes are preserved and a warning is logged.

At the end of import, the system stages the source cloud export SAS token in Vault
and saves a credential-free old-to-new question mapping for the later artifact copy.
The import job reports the staging run ID, imported question count, and whether source
export storage is available; it does not expose the source token.
No artifact files are copied during the record-restoration step. After the import job
completes, a separate background worker copies the files. Wait for that worker before
using imported cached question artifacts.

If source credential staging fails, import fails and requests workspace rollback.
Temporary destination credentials are cleaned up after workspace creation.
Source staging secrets are retained after a successful import for the background copy,
and are removed on a handled import failure or cancellation.

### Background Cached Artifact Copy

**Prerequisites:** Your environment must have API and jobhandler versions that support
cached artifact copy. Cloud export storage needs valid source credentials (SAS token for Azure or access keys for S3) with read access. The
destination active artifact storage needs write access. Retry requires workspace or
platform administrator access.

After workspace import completes, cached artifacts copy independently of vector setup:

- With cloud export storage, the worker reads exported snapshots in the same or a
  different environment.
- Without cloud export storage, a verified same-environment import reads source active
  storage. Older questions can use their source thread artifacts when no snapshot exists.
- Cross-environment imports without cloud export storage skip artifact copy. An unknown
  source environment also skips this local-copy path for safety.
- Imports with no restored cached questions start no artifact-copy job.

The destination uses its configured active artifact storage, not its export storage.
Workspace creation does not wait for copy completion.

**Progress:** Open **Post-Import Setup Status** from the workspace status pill or HUD.
The **Cached Question Artifacts** row shows completed/total questions and failed counts.
When copy is skipped, its notice remains available after other jobs finish. A skipped
copy is not a successful file transfer.

<!-- Screenshot: Cached Question Artifacts row showing partial failure and Retry -->

The import deploy-prechecks API adds `key="cache_artifacts"` with
the name **Cached Question Artifacts**. It reports completed and total question counts,
passed and failed counts, and `method="copy"` or `method="skip"`. A skipped copy shows:
“Source workspace has no cloud export storage configured for cross-environment copy.”
Skipped files were not transferred; a completed import alone does not make them usable.

**Retry:** Correct source or destination storage access, then click **Retry** on the
cached artifact row. Only workspace and platform administrators can use this control.
Artifact retry is independent of the vector setup job; it does not restart vector
collections. While an artifact copy is active, a second retry is not available.
The API equivalent is:

```http
POST /api/v3/subscriptions/{subscription_id}/cache-artifacts/retry
Content-Type: application/json

{"retry_all": false}
```

The body is optional. The default retries failed questions. A global failure or
cancellation retries the previous scope because some questions may not have been
attempted. Set `retry_all` to `true` to retry every question from the original import
after a failed run. The response contains `run_id`, `job_id`, `total_questions`, and
`status`; poll the import deploy-prechecks API for progress.

An active copy returns HTTP `409`. Completed or skipped copies have no failed run
to retry. Previously copied matching files are skipped during retry.
The source Vault secret remains after partial failure, error, or copy cancellation
and is deleted after successful copy. Workspace hard delete also cleans up retained
source secrets. Cleanup failures are logged without credentials.

**Limitations:** Copy cannot restore artifacts absent from source storage or replace an expired SAS
token automatically. For an unusable exported token, correct the source storage
credentials and create a new export/import.

**Does vector “Recreate” disable artifact copying?** No. Artifact copying has its own
source-storage and environment checks.

## Importing a Workspace
To import a workspace:
1. Go to the workspaces screen and click on **Import Workspace**.
   ![Import Workspace](./import/1_import_workspace.png)
   ![Import Menu](./import/2_import_workspace_menu.png)
2. **Upload the exported workspace ZIP file:** After uploading, the dialog box will display the pre-populated compute connection details from the exported workspace. 
   - You can edit these connection details directly in this dialog to point to your new destination database (e.g., your staging or production database).
   - **⚠️ Important Note for "Recreate" Vector Collections:** If you are importing into an environment with a different database, you **must** update the credentials here before proceeding. Because vector collection jobs are automatically triggered immediately after the import, they need the correct database credentials to query the right data.
   ![Upload Menu](./import/3_after_upload_import_menu.png)
3. Select the **Vector Collection** import option.
   ![Vector Collection Options](./import/3_after_upload_import_menu_vc_optoins.png)

   **Vector Collections: Recreate vs. Copy**
    - **Copy:** The system copies compatible vector collection snapshots from the source workspace. This can work within or across environments when source access and compatibility checks pass.
    - **Recreate:** The system rebuilds or re-embeds vector collections using destination database rows and background processing jobs. Use this when copy is unavailable or when you want to rebuild against different data.
   
   **ℹ️ Note:** The application will automatically select the appropriate option (Copy or Recreate) based on your source and destination environments. It is advised to keep the auto-selected option unless you are certain you need to override it.

4. If shown, expand **Cached Question Export Storage (optional)** to configure the
   destination workspace's future exports. Leave credentials empty to use App-Managed NFS.
   These fields do not replace the source storage descriptor used to copy imported artifacts.
5. Review any cached-artifact warning before proceeding. Click **Import** and wait
   for workspace creation to finish; artifact copying can continue afterwards.
   ![Import Progress](./import/4_after_clicking_impprt.png)


## Post-Import Checklist
After your workspace is imported, complete these configuration tasks:

1. **Update API Keys:** The new ChatApp deployment will require a fresh API key. You will need to update your integrations to use this newly generated key.
2. **Background Jobs:** Post-import setup jobs for Fewshots, Analytics Catalogue, Cache Questions, Autocorrection, Row Shortlisting, and node vectorization are automatically triggered after import. When cached questions are restored, the separate **Cached Question Artifacts** row reports copy progress or a skipped-copy notice. The **Post-Import Setup Status** dialog shows these results. See [Background Cached Artifact Copy](#background-cached-artifact-copy) for storage rules and retry. You can also view job information on the [Context Flow](../../context-flow/index.md) **Jobs** page under Run Logs.
   ![Post-Import Setup Status dialog](./import/after_import_vector_collection_setup/deploy-prechecks_dialog.png)
3. **Update Compute Connection Details:** When promoting a workspace across environments (e.g., from staging to production) where the destination requires different source databases, you may need to manually edit the workspace's compute connection details to point to the correct production data source. See the [Edit Workspace Compute Connection Details](../compute-engines/edit-workspace-compute.md) guide for instructions.


## Caveats: Deploying a ChatApp After Workspace Import
Restoring ChatApp definitions is not the same as completing runtime setup. Use the
supported import options or deployment workflow for the destination workspace, and
check post-import setup before using the app. Cached artifact copying is independent
of vector setup; wait for its completion before relying on imported artifacts.

### 1. Launch the ChatApp Deployment
- Click the **Deploy ChatApp Wizard** button to start the process.
  ![ChatApp deployment page](./import/after_import_vector_collection_setup/deploy_chatapp_wizard_button.png)
- The **Post-Import Setup Status** dialog shows the progress of the post-import vector collection setup jobs, including Fewshots, Analytics Catalogue, Cache Questions, Autocorrection, and Row Shortlisting.
  ![Post-Import Setup Status dialog](./import/after_import_vector_collection_setup/deploy-prechecks_dialog.png)
- Select the view-details icon for a collection to inspect its status. You can also view these jobs in the [Context Flow](../../context-flow/index.md) > **Jobs** page under run logs.
  ![Fewshots vector collection detail dialog](./import/after_import_vector_collection_setup/after_deploy_vector_collection_failed_then_retry.png)

### 2. Vector Collection Setup & Monitoring
After importing, the post-import vector collection setup is automatically triggered.
- The Job Run Logs page will show the progress of the **post-import vector collection setup**.
  ![Job Run Logs Page](./import/after_import_vector_collection_setup/job_run_logs_page_shows_post_import_vector_collection_setup_.png)
- You can click to **view detailed status** for more information.
  ![View Detailed Status](./import/after_import_vector_collection_setup/view_detailed_status.png)
