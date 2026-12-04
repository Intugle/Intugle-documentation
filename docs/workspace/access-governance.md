---
title: Access & Governance
---

# Access & Governance

Access and governance settings apply to the active **Workspace**, not to an individual user's personal profile. Workspace administrators use this area to control who can access the workspace, which data they can see, and which actions they can perform.

**Where to find it:** Application sidebar → **Profile** → **Workspace** → **Access Control**.

![Workspace Access Control page showing governance controls in the demo workspace](/img/manual/workspace-access-governance-current.png)

## Workspace Members and Roles

From **Profile > Workspace > Access Control** in the application, workspace administrators can:

- Invite workspace members by email.
- Assign the **Admin**, **Member**, or **Viewer** role.
- Create access groups for teams such as Finance, Marketing, or Support.
- Transfer workspace ownership.
- Remove members whose access is no longer required.

## Data Authorization Policies

Use authorization policies to restrict data access within the workspace:

- **Object-Level Security (OLS):** Restrict access to individual tables or columns.
- **Row-Level Security (RLS):** Filter the rows available to a user or group.
- **Document-Level Security:** Restrict which uploaded documents and knowledge-base content a user can query.

For policy syntax, evaluation order, and examples, see [Authorization & Policy Evaluation](../profile/authorization.md).

## Related Workspace Administration

- Configure the shared execution environment in [Compute Engines](../profile/compute-engines/databricks.md).
- Promote or restore complete environments through [Workspace Lifecycle](../profile/workspace-lifecycle/import-export.md).
