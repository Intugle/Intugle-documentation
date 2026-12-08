---
id: workspace
title: Workspace Overview
sidebar_position: 1
---

# Workspace

A **Workspace** is an isolated operational environment in Intugle for a specific project, domain, or team. Everything in Intugle—connected data sources, semantic layers, AI agents, prompts, concepts, few-shots, deployed apps, and chat sessions—belongs to a workspace.

**Where to find it:** Expand the application sidebar. The active Workspace is the first control, above **Home**.

![Expanded Intugle sidebar showing the Demo workspace switcher above Home, Data Connections, New Session, Sessions, Context Flow, and Profile](/img/manual/app-sidebar-expanded-current.png)

The Workspace switcher is located at the very top of the left navigation sidebar (represented by the briefcase icon with your active workspace name, e.g. `semantic_layer_versioning ▾`).

---

## 1. What a Workspace Contains

Every workspace functions as an independent, tenant-isolated boundary:

| Component | What It Stores | Isolation Level |
|---|---|---|
| **Data Connections** | Linked databases, cloud storage buckets (ADLS, S3, Azure Blob), BigQuery schemas, and uploaded files | Scoped strictly to the active workspace |
| **Semantic Context Graph** | Auto-generated table schemas, discovered foreign keys, and semantic column relationships | Independent per workspace |
| **Business Concepts & Glossary** | Metric formulas (e.g., *Customer Churn*, *Net Revenue Retention*) | Isolated to workspace agents |
| **Few-Shot Training Pairs** | Curated question-and-answer pairs teaching AI how to query data accurately | Isolated to workspace agents |
| **Deployed Applications** | Published ChatApps, Data Products, and Dashboards created by your team | Scoped to the workspace |
| **Sessions & Artifacts** | Conversational history, queries run, and generated tabular/Python extracts | Scoped per user within workspace |
| **Policies & Permissions** | Object-Level Security (OLS) and Row-Level Security (RLS) rules | Managed per workspace |

---

## 2. Using the Workspace Switcher

Click the **Workspace dropdown** at the top of the sidebar (or top-center bar) to view your accessible environments.

![Workspace switcher showing searchable workspace list and workspace creation actions](/img/manual/workspace-switcher-current.png)

The dropdown displays:

- **Search Workspaces:** Type to filter your workspaces in real-time.
- **Active Workspace Checkmark (✓):** Shows which workspace is currently active.
- **Workspace List:** Click any workspace name to switch immediately.
- **+ Create Workspace:** Launches the new workspace creation modal.

### How to Switch Workspaces

1. Click the active workspace name or briefcase icon at the top of the navigation sidebar.
2. Type in the **Search workspaces...** field to find a target environment.
3. Click the workspace name.
4. The application reloads with that workspace's dedicated data sources, apps, prompts, and sessions.

---

## 3. Creating a New Workspace

To set up a fresh environment for a new team or data domain:

1. Click the **Workspace switcher** in the navigation header.
2. Select **+ Create Workspace** at the bottom of the dropdown.
3. Enter a **Workspace Name** (e.g., `Marketing Analytics`, `Finance Production`).
4. Select the **Compute Engine** to power data queries (such as *Databricks*, *EMR Serverless*, or *DuckDB/Local*).
5. Choose the workspace visibility (**Private** to invitees or **Public** across your organization).
6. Click **Create**. Your new workspace opens immediately, ready for you to link data sources in [Data Connections](../connections/index.md).

---

## 4. Workspace Lifecycle & Promotion

Enterprise teams frequently develop queries, agents, and prompts in a development workspace before promoting them to staging or production environments.

Intugle provides native workspace lifecycle capabilities:

- **[Workspace Import & Export](../profile/workspace-lifecycle/import-export.md):** Export complete workspace archives—including Context Flows, concepts, few-shots, metadata definitions, and memory configurations—and import them into target environments with automated vector re-indexing.
- **[Cached Question Export Storage](./sandbox-storage.md#cached-question-export-storage):** Configure a separate cloud snapshot location for workspace transfer. Artifact files stay outside the ZIP and copy in the background after import; monitor and retry them in [Background Cached Artifact Copy](../profile/workspace-lifecycle/import-export.md#background-cached-artifact-copy).
- **[Change Management & Versioning](../profile/workspace-lifecycle/change-management.md):** Establish baseline versions, audit differences between workspace environments, and roll back configuration updates when needed.
- **[Workspace Activity (Beta)](../context-flow/index.md#tab-9--activity-beta):** Monitor a workspace-wide chronological audit trail of all configuration, data scope, and deployment changes.
