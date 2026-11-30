---
id: profile
title: Page 6 — Profile & Settings
sidebar_position: 7
---

# Page 6 — Profile & Settings

The **Settings** page is where you manage both workspace-level configurations (general details, access control, compute engines) and personal account settings.

To open Settings, click your user avatar icon in the bottom of the left sidebar navigation (or navigate to `#/profile/general`).

![Profile and Workspace Settings](/img/manual/07_profile_settings_light.png)

---

## Page Layout & Navigation

The Settings area is organized into two primary sections in the left settings menu:

```
Settings
 ├── Workspace
 │    ├── General
 │    ├── Access Control
 │    └── Engine
 ├── User
 │    ├── Profile
 │    ├── Account
 │    └── Preferences (Coming Soon)
 └── Log Out
```

---

## 1. Workspace Settings

Workspace settings govern the active workspace environment. Changes made here apply across all users and agents in this workspace.

:::info Admin Access
Modifying workspace details, managing access control, and transferring ownership require Workspace Administrator permissions.
:::

### 1a. General

The **General** page displays core workspace metadata:

| Field | Description |
|---|---|
| **Workspace Name** | The display name of the workspace. Admins can click the edit icon to rename it. |
| **Workspace ID** | The internal numeric database identifier (e.g., `79`). |
| **UUID** | The global unique identifier (e.g., `39ab5f71-5fdb-4267-9154-9c1695f3237a`), used in API calls and deep links. |
| **Compute Type** | The execution engine powering queries in this workspace (e.g., `Databricks`, `EMR Serverless`, or `DuckDB/Local`). |
| **Type** | Workspace visibility (`public` or `private`). |

---

### 1b. Access Control

The **Access Control** section provides enterprise Identity and Access Management (IAM) for the workspace:

#### Members & Roles
- **Workspace Members:** View all users who have access to this workspace.
- **Invite Users:** Add team members by email and assign their role (`Admin`, `Member`, or `Viewer`).
- **Transfer Ownership:** Workspace owners can transfer primary workspace ownership to another administrator.
- **Remove Member:** Revoke a user's access to this workspace.

#### Access Groups
- Group users into functional teams (e.g., `Marketing`, `Finance Analysts`, `Support Tier 2`).
- Assign policies to groups so permissions are automatically inherited by all group members.

#### Policies & Permissions (OLS & RLS)
- Create and assign granular JSON-based authorization policies:
  - **Object-Level Security (OLS):** Restrict access to specific tables or individual columns.
  - **Row-Level Security (RLS):** Filter rows dynamically based on user identity or attribute values (e.g., `country = 'US'`).
  - **Document-Level Security:** Control which unstructured documents and PDFs individual users or groups are allowed to query.

For complete policy syntax, precedence rules, and decision examples, see [Authorization & Policy Evaluation](./advanced/authorization.md).

---

### 1c. Engine (Compute Engine)

The **Engine** tab displays connection credentials and runtime configuration for the workspace's compute engine (such as Databricks SQL Warehouse or AWS EMR Serverless).

- View cluster endpoint, warehouse ID, and connection status.
- Update compute credentials during environment migrations or secret rotations.

For setup details, see [Databricks Compute](./advanced/compute-engines/databricks.md) and [EMR Serverless Compute](./advanced/compute-engines/emr-serverless.md).

---

## 2. User Settings

User settings are personal to your signed-in account.

### 2a. Profile

View and manage your personal user information:
- **Name:** Your display name.
- **Email:** The email address associated with your login (managed via SSO / identity provider).
- **Current Workspace:** Confirms which workspace is currently active.

---

### 2b. Account

The **Account** page allows self-service account management:
- **Delete Account:** Users can permanently delete their personal account. 

:::danger Account Deletion
Deleting your account is permanent. If you are the sole owner of a workspace, transfer ownership in **Access Control** before deleting your account to avoid orphaning the workspace.
:::

---

### 2c. Preferences

*Currently labeled Soon / Coming Soon.* This section is reserved for personal notification triggers, UI display preferences, and accessibility settings.

---

## 3. Workspaces Management

In addition to the Settings page, you can manage workspaces from anywhere using the **Workspace Switcher** in the top navigation or sidebar:

- **Switch Workspace:** Click any workspace name in the list to switch context immediately.
- **Search Workspaces:** Quickly filter large lists of workspaces by name.
- **+ Create Workspace:** Create a brand new workspace with fresh data connections and agents.
- **Import Workspace:** Promote or restore workspaces from an exported `.zip` bundle (see [Workspace Import/Export](./advanced/import-export.md)).

---

## 4. Log Out

Click **Log Out** at the bottom of the Settings sidebar to terminate your active session:
- Closes the active session on this device.
- All saved configurations, sessions, and memory entries remain securely stored in the cloud.
