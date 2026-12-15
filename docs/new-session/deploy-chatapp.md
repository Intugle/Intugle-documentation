---
title: Deploy a ChatApp
---

# Deploy a ChatApp

A **ChatApp** is a published conversational AI application that lets team members or customers ask questions without entering the full Intugle workspace.

## Before You Start

Make sure the workspace has:

- Connected data in [Data Connections](../connections/index.md).
- The required tables, documents, concepts, and few-shots prepared.
- A clear answer to which users should have access and which data they can query.

## Start a ChatApp Deployment

**Where to find it:** Application sidebar → **New Session** → chat toolbar → **Deploy**.

![New Session Deploy dialog opened from the chat toolbar](/img/manual/new-session-deploy-dialog-current.png)

1. Open **New Session** and refine the data context, agent selection, and scope for the experience you want to publish.
2. Click **Deploy** in the chat toolbar.
3. Choose **Create new ChatApp** to publish a new app, or **Update existing ChatApp** to publish a new version of an existing app.

## Configure What the ChatApp Can Use

Review every deployment scope before publishing:

**Data Scope is step 1.** Select only the structured tables, web search domains, and unstructured documents the ChatApp needs. This is the primary boundary for what the published ChatApp can use.

![Deploy Assistant Data Scope step showing selected tables, web search domains, and unstructured documents](/img/manual/new-session-deploy-data-scope-current.png)

| Scope | Decision |
|---|---|
| **1. Data Scope** | Choose the structured tables, web search domains, and documents the ChatApp may use. |
| **2. Agent Scope** | Select which specialist agents end users can use. |
| **3. Fewshots Scope** | Include verified example questions and answers. |
| **4. Concepts Scope** | Include business definitions and metric formulas. |
| **5. Semantic Changes** | Review semantic context changes included with the deployment. |
| **6. Dashboards Scope** | Attach relevant dashboards to the ChatApp when supported. This does not create a dashboard. |
| **7. Serving Options** | Configure access, APIs, response components (including **Enable Suggested Questions**, off by default), and other delivery settings. |
| **8. Scheduling** | Review any available schedule configuration. |
| **9. Config Summary** | Review the complete configuration before publishing. |

Publish only after verifying that the configured data scope matches the intended audience. For workspace-wide security controls, see [Authorization & Policy Evaluation](../profile/authorization.md).

## Find and Manage the Published ChatApp

After publishing, open **Home → Deployed Apps → ChatApps**.

![ChatApp card in Home Deployed Apps](/img/manual/chatapp-card-overview.png)

From the ChatApp card, you can:

- Open the live ChatApp in a new tab.
- Review the current version and deployment status.
- Open settings to update branding, FAQs, and other app behavior.
- Review deployment history and revert to an earlier version where available.
- Embed the ChatApp into an external website using [Embed a ChatApp](../homepage/embed-chatapp.md).

Use [Context Flow → Activity (Beta)](../context-flow/index.md#tab-9--activity-beta) to review changes to deployment configuration and scope.

## Suggested Follow-Ups & Clarifications in ChatApps

- **Suggested Questions (opt-in):** Turn on **Enable Suggested Questions** in **Serving Options** (off by default) to show clickable **Suggested follow-ups** beneath the latest completed response. Changes to this setting appear in **Config Summary** before publishing. Suggested follow-ups are omitted from older turns, shared links, and PDF exports.
- **Clarification Prompts:** When a user's question needs clarification, the ChatApp renders a standalone **Clarification** card with clickable option pills on the latest turn and keeps earlier clarification cards visible in read-only form.

## Browse Session Artifacts

Inside an active ChatApp conversation, the **Session artifacts** drawer is closed by default. Click the folder icon in the top header bar to open the slide-over drawer, browse and preview files created during the session (text, code, Markdown, JSON, CSV, Parquet previews, images, PDFs, and media), and download artifacts when downloads are enabled in Serving Options.
