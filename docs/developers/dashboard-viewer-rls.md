---
id: dashboard-viewer-rls
title: Viewer-Scoped Dashboard Data Access
sidebar_position: 7
---

# Viewer-Scoped Dashboard Data Access

## Overview

When **Viewer-Context Data Access** is enabled, dashboards enforce your workspace's [Authorization & Policy Evaluation](../profile/authorization.md) rules (object-level column restrictions and row-level filters) for every person who views a dashboard — across workspace dashboards, embedded dashboards, and deployed ChatApp boards.

Instead of serving a static snapshot saved by the dashboard creator, Intugle resolves each viewer's effective permissions before returning or executing chart and table widgets.

<!-- Screenshot: Dashboard header showing the Access Context group selector and Refresh All button -->

---

## Prerequisites & Permissions

- **Workspace membership:** Viewers must be authenticated members of the workspace (or deployed ChatApp).
- **IAM policies (optional):**
  - If your workspace has **no IAM policies** configured, authorized workspace members can view all dashboard widgets normally.
  - Once **at least one IAM policy** exists in the workspace, every chart and table widget is evaluated against the viewer's effective column and row policies before rendering.
- **Static KPI cards:** Static KPI cards render directly from their configured metric text and do not execute SQL queries.

---

## Access & Group Context Switching

### Personal Access vs. Group Context

1. Open any dashboard in **View** mode (or open a board inside a deployed ChatApp).
2. If you belong to one or more IAM groups, an **Access context** selector appears in the header.
3. Choose **Personal access** to view data using your combined user permissions, or select a specific IAM group to preview data scoped strictly to that group's policies.
4. For embedded dashboards (`/dashboard/:id/embed`), you can also pre-select a group via the `?group_id=<group_id>` query parameter. The server validates your membership in that group before rendering any widget.

Switching the access context immediately clears payloads from the previous scope so data from one role never flashes while another role loads.

### Widget Status States

| State | Meaning | Action |
|---|---|---|
| **Loading** | Query and visualization are running in an isolated sandbox for your access context. | Automatic — updates progressively as each widget finishes. |
| **Access Denied (Lock)** | Your current access context does not have permission for one or more underlying tables or columns. | Contact your workspace administrator or switch to an authorized group context. |
| **Unavailable (Info)** | The widget lacks required data-asset declarations or uses an unsupported execution type. | Re-pin or modify the widget from a fresh query if needed. |
| **Error (Retry)** | A temporary execution or cache issue occurred while rendering the widget. | Click **Retry** on the widget card to re-run that widget. |

---

## Refresh & Caching Behavior

- **Effective-Access Cache Sharing:** Rendered widget outputs are cached using a cryptographic fingerprint of the widget's definition, active version, render generation, and the viewer's resolved IAM column/row rules. Viewers with identical effective access share cached renders automatically without re-running queries.
- **Automatic Policy Invalidation:** Any change to workspace IAM policies — including adding the first policy to a previously unrestricted workspace — shifts the access fingerprint so stale broader results are never served.
- **Refresh All & Per-Widget Refresh:**
  - Clicking **Refresh All** (or the refresh icon on an individual widget) increments the widget's render generation without creating a new version or modifying the widget definition.
  - Your current dashboard immediately rebuilds for your active access context while keeping your previous same-scope view visible under a **Refreshing…** indicator.
  - Other viewers rebuild lazily on their next visit under their own permissions.

---

## Limitations & Privacy

- **Isolated ephemeral execution:** Viewer-specific query results are executed in short-lived per-job sandboxes and deleted immediately after the chart or table payload is produced.
- **No cross-viewer parquet exposure:** When IAM policies are active, raw backing-data endpoints refuse direct reads of author-generated parquet files.
- **SQL-backed KPI cards & scheduled auto-refresh:** Dynamic SQL execution for KPI cards and timed auto-refresh intervals are planned for a future release.

---

## FAQ

**Why did one widget show a lock icon while other widgets on the same dashboard loaded?**
Permissions are evaluated per widget. If a dashboard combines charts from multiple tables and your role only lacks access to one table, only the widgets depending on that table are blocked.

**Does refreshing a dashboard overwrite what other team members see?**
No. Refreshing invalidates cached outputs across all access contexts and eagerly refreshes your own view, so each colleague still sees data filtered strictly to their own permissions when they view or refresh the dashboard.

**Can I use `?group_id=` in an embed URL for a group I do not belong to?**
No. The backend verifies group membership on every request and rejects unauthorized group IDs.
