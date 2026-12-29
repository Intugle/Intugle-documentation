---
id: embeddings
title: Embedding Models
sidebar_position: 3
---

# Embedding Models

Workspace **Embedding Models** let administrators configure custom or platform-managed embedding providers and assign them independently across Intugle's 8 semantic search categories—with **zero-downtime background re-syncs** when switching models.

:::info Admin access required
Viewing embedding configurations is available to workspace members, while creating, editing, deleting, or reassigning embedding models requires **Workspace Admin** or **Platform Admin** permissions.
:::

---

## Overview

Intugle uses vector embeddings across 8 distinct search categories:

| Category | What it powers |
|---|---|
| **Few-shots** | SQL few-shot example retrieval and semantic similarity matching |
| **Concepts** | Business concepts, metrics, and synonym semantic search |
| **User Memory** | Long-term conversational user memory embeddings |
| **Metadata (Node Search)** | Semantic search across semantic-layer tables, columns, and graph nodes |
| **Cache** | Semantic matching against previously answered and cached questions |
| **Row Shortlisting** | Semantic row retrieval for high-cardinality table shortlisting |
| **Auto-Correction** | Distinct column value matching for filter and entity autocorrection |
| **Unstructured Documents** | Text RAG chunk embeddings for uploaded files and knowledge bases |

---

## Managing Embedding Configurations

Navigate to **Context Flow → Agent Configurator → Embeddings** to manage your workspace's embedding registry.

### Adding a Custom Configuration

1. Click **Add Configuration**.
2. Select a provider (OpenAI, Azure OpenAI, AWS Bedrock, Google Gemini, Google Vertex AI, Cohere, Hugging Face, or Local AI Services).
3. Enter a **Display name** and provider-specific configuration (or switch to **JSON** mode for advanced parameters).
4. *(Optional)* Click **Test connection** to verify credentials and inspect latency and vector dimensions before saving.
5. Click **Add configuration**. If dimensions are left blank, Intugle automatically probes the model on save to detect its vector size.

### Testing, Duplicating, and Editing

- Open the **`⋯`** menu on any configuration card to **Test connection**.
- Custom configurations can also be **Edited**, **Duplicated** (cloning credentials securely into a new independent configuration), or **Deleted** when unused.
- Once a configuration is assigned to a category or pinned by a deployed ChatApp, its vector-space fields (provider, model, dimensions) are locked to protect index integrity; display name and notes remain editable.

---

## Assigning & Re-syncing Categories

1. In **Category Assignments**, select a new embedding configuration from the dropdown for any category.
2. Click **Save** and confirm in the **Confirm & Re-sync** dialog.
3. Intugle rebuilds vectors in the background into a staging index while live search continues serving from the active model with **zero downtime**.
4. Once complete, the new index is atomically promoted and the category status returns to **Active**.

### Monitoring, Aborting, and Retrying Runs

- While a re-sync is in progress, click **`View live run #<id> ↗`** to open **Context Flow → Jobs → Run Logs** filtered to that run.
- You can **Abort** an active `Embedding Re-sync` run from Run Logs; the live model remains untouched and the category unlocks **Retry** on the Embeddings page.
- All model and assignment changes are recorded in **Context Flow → Activity** (credentials and API keys are never exposed).
