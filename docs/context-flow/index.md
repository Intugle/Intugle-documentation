---
id: context-flow
title: Context Flow
slug: /context-flow
sidebar_position: 1
---

# Context Flow

The **Context Flow** page is the control center for customizing how Intugle's AI agents think, reason, and respond to your questions. This is where you fine-tune the AI to understand your specific business context, terminology, and data.

:::warning Admin access required
To edit prompts, concepts, few-shots, and metadata, you must enable the **Admin** toggle (top-right corner). Without it, you can view but not modify configurations.
:::

---

## Understanding the Context Flow System

When you ask Intugle a question, here's what happens behind the scenes:

```
┌─────────────────────────────────────────────────────────────────────┐
│                        YOUR QUESTION                                 │
│              "What were our top products last quarter?"              │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    ORCHESTRATION AGENT                               │
│  • Reads your question                                               │
│  • Checks Universal Instructions (global rules)                      │
│  • Decides which specialist agent(s) to call                         │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
           ┌───────────┐  ┌───────────┐  ┌───────────┐
           │ MetaData  │  │   Data    │  │ Semantic  │
           │ Analysis  │  │ Analysis  │  │   Graph   │
           └───────────┘  └───────────┘  └───────────┘
                    │             │             │
                    └─────────────┼─────────────┘
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    AI REFERENCES:                                    │
│  • Analytics Catalog → Business concept definitions                  │
│  • Few-Shots → Example Q&A pairs for similar questions               │
│  • Metadata → Table/column descriptions and relationships            │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        YOUR ANSWER                                   │
│  "Based on your sales data, the top 5 products by revenue were..."   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Page Layout

The page has **nine tabs** in the left navigation panel:

| Tab | Purpose |
|---|---|
| **Agent Configurator** | Edit agent prompts, manage skills, configure embedding models, connect MCP servers, and set up developer MCP servers |
| **Few-Shots** | Create example Q&A pairs to train the AI |
| **Concepts** | Define business concepts and metric formulas (formerly Analytics Catalog) |
| **Metadata** | View and edit table/column descriptions with Use Case Summary |
| **Cache** | View and manage cached questions for faster responses |
| **Memory** | Manage workspace and ChatApp user memories, update triggers, and retrieval parameters |
| **Jobs** | Manage scheduled background tasks, inspect run execution logs, and view asset dependency graphs |
| **Observability** | Monitor AI agent interactions, inspect evaluation metrics, and analyze query performance |
| **Activity (Beta)** | Review a workspace-wide timeline of tracked context and configuration changes |

### Global Controls (Top-Right)

| Control | What It Does |
|---|---|
| **Subscription** toggle | Switch between subscription views |
| **Admin** toggle | Enable edit mode for all configurations |
| **+ Add LLM Model** | Connect additional AI models (GPT-4, Claude, Gemini, etc.) |

---

## Tab 1 — Agent Configurator

The **Agent Configurator** lets you customize how each AI agent processes questions, manages reusable capabilities, connects to external MCP tools, and exposes development agents to local coding assistants.

### Sub-Navigation

The Agent Configurator features five dedicated sections in the left sub-navigation:

| Section | What It Does |
|---|---|
| **Prompts** | View the visual agent flow, select active agents, edit task prompts, configure classifiers, and toggle response structures |
| **Skills** | Manage reusable, file-based agent instructions (`SKILL.md`) and supporting workspace resources |
| **Embeddings** | Configure platform or custom embedding providers and assign them across all 8 semantic search categories with zero-downtime re-syncs |
| **MCP Connectors** | Connect external Model Context Protocol (MCP) servers and configure tool-level permissions for agents |
| **MCP Server** | Access the Developer MCP Server credentials and configure local developer client integrations (Cursor, Claude Desktop) |

---

### Prompts & Agent Flow

The **Prompts** tab provides an interactive canvas and configuration controls for your agent pipeline.

![Agent Configurator tab](/img/manual/pf-agent-configurator.png)

#### Controls & Canvas Features

1. **Agent Flow Selector:** Switch between different agent flows, such as the standard conversational pipeline or specialized classifier task flows.
2. **Interactive Flowchart Canvas:** Shows the sequence of agents and decision steps. Click on any node in the canvas to open its prompt editor.
3. **Active Agents Counter (`Agents X/Y`):** Open the active agent selector to toggle individual specialist agents on or off. Click **Apply** to commit changes or **Reset** to revert to workspace defaults.
4. **Prompt Editor Drawer:** When an agent task node is selected, edit the system instructions, test prompts with sample input, and save versioned updates.
5. **Admin Mode:** Enable the **Admin** toggle in the top-right header to modify prompts. When disabled, prompts are displayed in read-only mode.

#### Response Configuration: Show the SQL Behind an Answer

In the response configuration settings, administrators can enable the **Query Use** (`query_use`) toggle. 
- When enabled, the AI response includes the exact SQL query generated to produce the result table or chart, allowing users to verify data lineage and query logic directly in chat.
- When disabled (default), only the final answer and visualizations are presented.

#### Response Configuration: Suggested Questions

In **Response Config** (and in the ChatApp Deploy Wizard under **Serving Options**), administrators can enable the **Suggested Questions** (`suggested_questions`) toggle.
- **Default:** Disabled (`false`).
- **When enabled:** Completed responses include up to three clickable **Suggested follow-ups** below the response actions bar on the latest turn. Older turns, archived sessions, shared links, and PDF exports hide the strip automatically, while **Agent Observability** and **Cached Questions** previews display the generated suggestions in read-only form for auditing.
- **Clarification prompts:** Independently of this toggle, when an agent requests clarification on an ambiguous query, the UI displays a dedicated **Clarification** card with clickable option pills on the latest turn and preserves the card in read-only form on historical turns.

#### Classifier Tasks

In addition to standard prompt tasks, the flow supports **Classifier Tasks**:
- Define a system instruction and decision schema (such as **Choice**, **Score**, or **Boolean/Null**).
- Used by orchestration agents to categorize incoming queries, determine confidence thresholds, or route requests to specialized sub-agents.

#### Specialist Agent Categories Explained

Each agent specializes in a distinct stage of the reasoning and query execution pipeline:

| Agent | Role | When It's Called |
|---|---|---|
| **Orchestration Agent** | The coordinator — decides which specialist to invoke | Initial query triage and routing |
| **Semantic Graph Agent** | Navigates the context graph and table relationships | Complex questions across multi-table domains |
| **MetaData Analysis** | Analyzes table definitions, column types, and glossary terms | Schema grounding and column discovery |
| **Data Analysis** | Formulates and executes SQL queries against connected databases | Quantitative data retrieval and aggregations |
| **Data Transformation** | Cleans, filters, and reshapes tabular results | Formatting, pivot operations, and calculations |
| **Link Discovery** | Identifies potential foreign keys and semantic links | Graph generation and relationship discovery |
| **Document Search** | Searches and retrieves text from unstructured documents | Questions referencing uploaded PDFs and docs |
| **Web Search** | Searches external web sources for current context | When external industry or live information is requested |

---

### Skills

Skills are reusable, file-based instructions that give agents specialized guidance for a repeatable job. Each skill is stored in a `SKILL.md` file and can include supporting resources in the same skill folder.

![Skills workspace](/img/manual/skills-overview.png)

#### Open and Edit a Skill

1. Go to **Context Flow** → **Agent Configurator** → **Skills**.
2. In the **Skills** panel, select the skill folder and then the `SKILL.md` file or supporting resource you want to view.
3. Update the Markdown instructions in the editor. The toolbar provides common Markdown formatting, templates, undo/redo, and fullscreen editing.
4. Click **Save** to create a new saved version of your changes.

Use the skill instructions to define the role, approach, examples, expected output, and any checklist the agent should follow. Keep instructions specific to the skill so they remain reusable across relevant agent tasks.

#### Manage Skill Availability and History

| Control | What It Does |
|---|---|
| **Enable / Disable** | Turn an individual skill on or off without deleting its files. Disabled skills are shown with a strikethrough in the Skills panel. |
| **History** | Open the version history for the selected skill file. You can view a previous version's diff and restore an earlier version when needed. |
| **Copy** | Copy the current skill instructions for reuse outside the editor. |
| **Activity** | Open the Skills activity log to review changes. |

#### Administrator Controls

Administrators manage the seed Skills workspace used to provision skills for subscriptions. Seed-skill edits do not change existing workspaces until they are synced.

| Control | What It Does |
|---|---|
| **Export / Import** | Export or import the seed Skills archive. |
| **Apply to new workspaces** | Save the current seed Skills for future workspaces. |
| **Apply + Sync to all workspaces** | Save the seed Skills and synchronize them to all workspaces. User-created files and folders are preserved during synchronization. |
| **Sync Status** | Review sync progress, failed workspaces, and retry or cancel an active sync. |

:::tip Skill-writing guidance
Describe when the skill should be used, what inputs it expects, the steps it should take, and the output it must return. Include concise examples when the task has important business rules or edge cases.
:::

---

### Embeddings

The **Embeddings** section lets administrators configure custom or platform-managed embedding providers and assign them independently across Intugle's 8 semantic search categories—with **zero-downtime background re-syncs** when switching models.

:::info Admin access required
Viewing embedding configurations is available to workspace members, while creating, editing, deleting, or reassigning embedding models requires **Workspace Admin** or **Platform Admin** permissions.
:::

<!-- Screenshot: Context Flow → Agent Configurator → Embeddings -->

#### Search Categories

Intugle uses vector embeddings across 8 distinct search categories:

| Category | What It Powers |
|---|---|
| **Few-shots** | SQL few-shot example retrieval and semantic similarity matching |
| **Concepts** | Business concepts, metrics, and synonym semantic search |
| **User Memory** | Long-term conversational user memory embeddings |
| **Metadata (Node Search)** | Semantic search across semantic-layer tables, columns, and graph nodes |
| **Cache** | Semantic matching against previously answered and cached questions |
| **Row Shortlisting** | Semantic row retrieval for high-cardinality table shortlisting |
| **Auto-Correction** | Distinct column value matching for filter and entity autocorrection |
| **Unstructured Documents** | Text RAG chunk embeddings for uploaded files and knowledge bases |

#### Managing Embedding Configurations

Navigate to **Context Flow** → **Agent Configurator** → **Embeddings** to manage your workspace's embedding registry.

1. Click **Add Configuration**.
2. Select a provider (OpenAI, Azure OpenAI, AWS Bedrock, Google Gemini, Google Vertex AI, Cohere, Hugging Face, or Local AI Services).
3. Enter a **Display name** and provider-specific configuration (or switch to **JSON** mode for advanced parameters).
4. *(Optional)* Click **Test connection** to verify credentials and inspect latency and vector dimensions before saving.
5. Click **Add configuration**. If dimensions are left blank, Intugle automatically probes the model on save to detect its vector size.

- Open the **`⋯`** menu on any configuration card to **Test connection**.
- Custom configurations can also be **Edited**, **Duplicated** (cloning credentials securely into a new independent configuration), or **Deleted** when unused.
- Once a configuration is assigned to a category or pinned by a deployed ChatApp, its vector-space fields (provider, model, dimensions) are locked to protect index integrity; display name, transport options, and API key rotation remain editable.

#### Assigning & Re-syncing Categories

1. In **Category Assignments**, select a new embedding configuration from the dropdown for any category.
2. Click **Save** and confirm in the **Confirm & Re-sync** dialog.
3. Intugle rebuilds vectors in the background into a staging index while live search continues serving from the active model with **zero downtime**.
4. Once complete, the new index is atomically promoted and the category status returns to **Active**.

- While a re-sync is in progress, click **`View live run #<id> ↗`** to open **Context Flow → Jobs → Run Logs** filtered to that run.
- You can **Abort** an active `Embedding Re-sync` run from Run Logs; the live model remains untouched and the category unlocks **Retry** on the Embeddings page.
- All model and assignment changes are recorded in **Context Flow → Activity** (credentials and API keys are never exposed).

#### Deployed ChatApp Pinning

- Deploying a ChatApp snapshots each category's active embedding model so live ChatApps keep querying their pinned vector space even if the workspace later switches models or dimensions.
- Custom models pinned by an active ChatApp remain locked against vector-space edits and deletion until the ChatApp is redeployed to a new model or removed.

---

### MCP Connectors

The **MCP Connectors** section enables your Intugle agents to use external tools and capabilities exposed via the Model Context Protocol (MCP).

![MCP Connectors Directory and Custom Server Setup](/img/manual/mcp-connectors-overview.png)

- **Browse Connector Directory:** Install pre-built integrations for external platforms (such as GitHub, Slack, web scrapers, or ticketing systems).
- **Custom MCP Server:** Connect private or proprietary MCP endpoints by specifying the server URL, transport type (SSE or Streamable HTTP), and header-based authentication.
- **Tool-Level Permissions:** Configure granular allow/deny permissions for specific tools exposed by each connector, ensuring agents only invoke safe, authorized actions.

For complete integration steps and tool authorization details, see the [MCP Connectors Guide](../developers/mcp/mcp-connectors.md).

---

### MCP Server (Developer MCP & Dev Agents)

The **MCP Server** section allows local developer tools (such as Claude Desktop, Cursor, or custom development environments) to connect directly to Intugle's development agents.

![Developer MCP Server and Dev Agents Configuration](/img/manual/developer-mcp-server.png)

- **Developer Endpoint & API Key:** View the workspace MCP Server URL and generate or regenerate developer API keys (Administrator privileges required).
- **Agent Selection:** Select which development agents (e.g., *Data Analyst*, *Metadata Explorer*) and custom tools are exposed to your local client.
- **Client Configuration:** Copy pre-formatted JSON configurations directly into your client's settings file (`claude_desktop_config.json` or Cursor MCP settings).

:::warning Key Invalidation
Regenerating an MCP Server API key immediately invalidates all active sessions and existing client configurations using that key.
:::

For complete client configuration and tool payload specifications, see [MCP Server Configuration](../developers/mcp/mcp-server.md).

---

## Tab 2 — Few-Shots

Few-Shots are **example question-and-answer pairs** that teach the AI how to handle specific types of queries for your business.

![Few-Shots Management](/img/manual/few-shots-management.png)

### Why Few-Shots Matter

Without few-shots, the AI might:
- Use the wrong table for a query
- Misunderstand business terminology
- Calculate metrics incorrectly

With few-shots, you show the AI: *"When someone asks THIS, here's exactly how to answer."*

### Few-Shot Card Details

Each card shows:

| Field | Description |
|---|---|
| **Name** | Descriptive title (e.g., "Customer 360 Query") |
| **Status** | 🟢 Active (AI uses it) or 🔴 Inactive (disabled) |
| **Table Tags** | Which data tables this example references |
| **Created By** | Who authored this few-shot |

### Top-Right Actions

| Button | What It Does |
|---|---|
| **Find Similar** | Identifies duplicate or overlapping few-shots |
| **Import/Export** | Bulk import/export few-shots as JSON or CSV |
| **Run All** | Tests all active few-shots to verify they still work |
| **+ New Few-Shot** | Create a new example Q&A pair |

### Creating a New Few-Shot

1. Click **+ New Few-Shot**
2. Enter a **question** — the type of query users might ask
3. Enter the **ideal answer** or SQL query the AI should generate
4. Select which **tables** are involved
5. Set status to **Active**
6. Click **Save**

---

## Tab 3 — Concepts (Analytics Concepts)

The Concepts tab (formerly Analytics Catalog) is a library of **business concepts and metric definitions** that the AI references when answering questions.

![Analytics Concepts](/img/manual/analytics-concepts.png)

### What is a Concept?

A **concept** is a business term with a defined meaning. For example:

| Concept Name | Definition |
|---|---|
| **Customer Churn** | "Customers who cancelled their subscription in the last 30 days, calculated as cancelled / total active" |
| **Net Revenue Retention** | "Revenue from existing customers this period / revenue from same customers last period × 100" |
| **Top Products** | "Products ranked by total order value, excluding returns and refunds" |

### Why Concepts Matter

Without concepts, asking "What's our churn rate?" might give inconsistent results because the AI doesn't know YOUR specific definition. With a concept, it always uses your formula.

### Top-Right Actions

| Button | What It Does |
|---|---|
| **Find Similar** | Find duplicate or overlapping concepts |
| **Import/Export** | Bulk import/export concepts |
| **Delete All** | Remove all concepts |
| **+ New Concept** | Create a new business concept definition |

### Creating a New Concept

1. Click **+ New Concept**
2. Enter a **concept name** (e.g., "Monthly Active Users")
3. Write a **description** explaining what this metric means and how to calculate it
4. Set status to **Active**
5. Click **Save**

---

## Tab 4 — Metadata

The Metadata tab provides a **tabular view** of all your data tables, columns, relationships, and descriptions. It now includes the **Use Case Summary** feature for documenting your data context.

![Metadata Management](/img/manual/metadata-management.png)

### Page Header Summary

```
Metadata Management
Tabular view for all column metadata and table relationships
19 tables · 192 columns · 35 links
```

This tells you exactly how much data the AI has access to.

### Four Sub-Tabs

| Sub-Tab | What It Shows |
|---|---|
| **Use Case Summary** | Document the overall use case and business context for your data |
| **Table Metadata** | All tables with domain, name, description, row/column counts |
| **Column Metadata** | Every column across all tables with types and descriptions |
| **Relationships** | Foreign-key links between tables |

### Use Case Summary (New)

The Use Case Summary tab allows you to:
- Document the business context and purpose of your data
- Provide summary content that guides AI understanding
- Track version history of changes
- Add change notes for audit purposes

### Version Control

- **Edit Tab**: Make changes to metadata
- **Version History Tab**: View historical changes and compare versions
- **Commit Changes**: Save changes with optional change notes
- **History**: View the complete change history

### Table Metadata Columns

| Column | Description |
|---|---|
| **Domain** | Business domain (Marketing, Sales, Products, Support) |
| **Table Name** | The actual table name in your database |
| **Glossary** | AI-generated description of what the table contains |
| **Table Type** | Source = raw data table |
| **Row Count** | Number of rows |
| **Column Count** | Number of columns |

### Top-Right Actions

| Button | What It Does |
|---|---|
| **Use Case Summary** | View/edit a summary of use cases across your data |
| **Table Metadata** | View and edit table-level metadata |
| **Column Metadata** | View and edit column-level metadata |
| **Relationships** | Manage table relationships and links |
| **History** | See change history of metadata edits |
| **Commit Changes** | Save and apply any edits you've made |

### Editing Metadata

Click any cell to edit it directly:
- Edit **Glossary** descriptions to help the AI understand table contents
- Change **Domain** assignments to re-classify tables

:::warning
Click **Commit Changes** (red button) after editing — changes are NOT saved automatically.
:::

---

## Tab 5 — Cache

The Cache feature stores previously asked questions and their responses for faster retrieval.

![Cache Management](/img/manual/cache-management.png)

### How Cache Works

1. When a user asks a question, the system checks if a similar question exists in the cache
2. If found, the cached response is returned immediately, reducing latency and LLM costs
3. If not found, the question is processed normally and the result may be cached

:::info Cache Eligibility
Only self-contained questions—those using no generated artifacts, or only artifacts generated within that same question—can be cached. Questions that depend on artifacts generated by an earlier question, or dependent follow-ups in sessions with prior artifacts, cannot be cached. See [Session Artifacts & Feedback](../new-session/artifacts-feedback.md#cache-eligibility) for details.
:::

### Features

| Feature | Description |
|---|---|
| **Search** | Search through cached questions |
| **View Details** | Select a cached question to view its full response |
| **Delete** | Remove specific cached entries |

### Benefits

- **Faster Response Times**: Cached questions return instantly without LLM processing
- **Cost Reduction**: Reduces LLM API calls for repeated or similar questions
- **Consistency**: Ensures consistent answers for the same questions across users

### Use Cases

- High-frequency questions that don't change often
- Standard reports and metrics queries
- Common data lookups

---

## Tab 6 — Memory

The **Memory** tab provides a dual-panel workspace that combines **Universal Instructions** (global rules applied to all queries) with persistent **User Memory** (dynamically learned preferences and facts per user).

![Memory Management: Universal Instructions and User Memory](/img/manual/memory-management.png)

### Layout Overview

The screen is split into two complementary panels:

1. **Left Panel: Universal Instructions**
   - **Edit Tab:** Author global system guidelines (e.g., date formats, currency rules, compliance boundaries, tone of voice) that apply to every query regardless of user or agent.
   - **Version History Tab:** View historical snapshots of universal instructions, inspect commit diffs, and restore earlier revisions.
   - **Change Notes:** Document why changes were made to provide an audit trail for your team.

2. **Right Panel: User Memory**
   - Automatically records user preferences, specific data filters, and past constraints discovered during conversational sessions.
   - Unlike static prompts, user memory enables agents to remember context (e.g., *"User prefers metrics in USD"*, *"Always filter out test accounts"*).

---

### Managing User Memories

- **Scope Selector:** Switch between **Developer Workspace** (internal development testing) or a specific **Deployed ChatApp** (production end-user memory).
- **User Selector:** Select any team member or end-user from the dropdown to inspect the specific memories recorded for their account.
- **Search:** Search memory records by keyword to locate specific preferences or statements.
- **Delete / Edit:** Administrators can remove inaccurate or outdated memory records to prevent agents from retaining obsolete context.

---

### Memory Configuration Dialog

Click **Settings** in the User Memory header to open the configuration dialog:

![App Memory Configuration Settings Dialog](/img/manual/memory-configuration.png)

| Setting | Description |
|---|---|
| **Enable Memory** | Toggle user memory extraction and retrieval on or off for this workspace or ChatApp |
| **Sync Strategy** | Choose between **Immediate** (extract memories after every conversation turn) or **Scheduled** (sync memory in batches via background scheduler) |
| **Retrieval Top-K** | The maximum number of relevant memory items injected into the agent prompt per query (default: 5) |
| **Similarity Threshold** | Minimum semantic cosine similarity score required for a memory item to be retrieved |
| **Import / Export** | Export user memory collections to a ZIP archive or import memories from another environment |

---

## Tab 7 — Jobs & Scheduled Processing

The **Jobs** tab provides full operational visibility and scheduling control over background data processing, vector synchronization, memory maintenance, and automated evaluations.

![Jobs Management Schedules](/img/manual/jobs-management.png)

### Three Sub-Tabs

| Sub-Tab | What It Shows |
|---|---|
| **Jobs** | Active and paused scheduled tasks, cron expressions, next run times, and recent execution statuses |
| **Run Logs** | Detailed historical execution logs, durations, and error traces for all runs |
| **Asset Schedule Graph** | Interactive DAG showing asset dependencies and scheduled run sequences |

---

### 1. Jobs (Schedules)

The Jobs table lists all recurring tasks configured for the workspace:

| Column | Description |
|---|---|
| **Name** | Name of the scheduled job (e.g., *Row Shortlisting*, *Auto Correction*, *Memory Sync*, *Evaluations*) |
| **Schedule** | Human-readable schedule and cron frequency (e.g., *Every day at 06:00 UTC*) |
| **Status** | 🟢 **Active** (schedule running normally) or ⏸️ **Paused** |
| **Next Run** | Scheduled timestamp for the next upcoming execution |
| **Recent Runs** | Compact status sparkline showing the outcome of recent executions (🟢 Completed, 🔴 Failed, 🔵 Running) |
| **Deployed App** | Associated ChatApp or workspace |
| **Actions** | Trigger manual run, pause/resume, edit schedule, or delete |

#### Job Management Actions

- **Search & Filters:** Search jobs by name, filter by status (**All**, **Active**, **Paused**), or filter by **Deployed App**.
- **Customize Columns:** Click **Columns** to show or hide table fields.
- **Create Schedule:** Click **+ Create Schedule** to add a new recurring job:
  1. Select the task type (e.g., *Memory Sync*, *Row Shortlisting*, *Evaluation Metrics*).
  2. Set the frequency (Daily, Weekly, Hourly, or custom Cron syntax).
  3. Target the workspace or a specific deployed ChatApp.
  4. Save and activate the schedule.

---

### 2. Run Logs

![Run Logs execution history](/img/manual/jobs-run-logs.png)

The **Run Logs** tab provides an operational history of background and scheduled job executions:

- **Filtering:** Filter runs by status (**All**, **Completed**, **Running**, **Failed**, **Aborted**), job type, or date range.
- **Live Polling:** Active runs update automatically in real time, showing execution progress and elapsed duration.
- **Run Details Drawer:** Click on any run row to view its execution details:
  - Run ID, job name, schedule affiliation, and timestamp.
  - Final execution status, duration, and operational remarks.
  - **Abort Action:** For supported active running tasks (such as active row-shortlisting or auto-correction runs), administrators can click **Abort** to cancel the running job.

:::info Action Availability
The available actions and metrics in the details drawer depend on the specific task type and its execution state. Completed runs provide immutable audit logs, while active runs expose cancellation options where supported.
:::

:::tip Workspace Import Setup
When promoting workspaces via import/export, post-import vector setup jobs (Few-Shots, Concepts, Cache, Row Shortlisting) are automatically logged here. Review the Run Logs tab to verify that all post-import background jobs completed successfully.
:::

---

### 3. Asset Schedule Graph

The **Asset Schedule Graph** provides an interactive DAG (Directed Acyclic Graph) visualization of data assets and their downstream job dependencies.

![Asset Schedule Graph DAG](/img/manual/asset-schedule-graph.png)

- Visualizes how upstream database connections, tables, and raw documents flow into profiling, business glossary generation, relationship discovery, and vectorization jobs.
- Identifies pipeline bottlenecks and upstream dependencies before triggering manual re-runs.

---

## Tab 8 — Observability

Observability provides comprehensive monitoring, evaluation metrics, and analytics for all AI agent interactions.

![Observability](/img/manual/observability.png)

### Overview

The Observability tab gives you full visibility into:
- What questions users are asking
- How the AI is responding
- Performance metrics (execution time, errors, and token latency)
- User feedback on responses (thumbs up/down and comments)
- Groundedness and confidence evaluations

### Cached Query Indicator & Zero-Cost Accounting

When an answer is resolved using previously cached query responses:
- A **Cached** badge is prominently displayed next to the query in the Observability log.
- **Full Replay:** Completely cached queries bypass LLM inference and are accounted as **$0.00** execution cost.
- **Partial Replay:** When a query combines cached metadata with new data transformations, the badge reflects partial replay and records only the incremental model inference costs.

### Confidence Evaluation Task

New workspaces have the **Confidence Evaluation** task enabled by default:
- Automatically scores AI responses on semantic grounding, factual accuracy against retrieved data, and hallucination risk.
- Displays confidence score distributions across deployed apps, helping administrators detect degrading prompt performance before users report issues.

### Interactive Analytics Drill-Down

The Observability dashboard allows you to drill into specific queries directly from aggregated charts:
- Click on any bar, trend line, or chart mark (such as an error spike or high-latency point).
- The queries table automatically filters to display the specific user sessions and questions that occurred at that point in time, enabling instant root-cause analysis.

### Filters

You can filter the data by multiple criteria:

| Filter | Description |
|---|---|
| **Deployed App** | Filter by specific deployed applications |
| **User Name** | Filter by user who made the query |
| **Session ID** | Filter by specific session |
| **Query ID** | Filter by specific query |
| **Feedback** | Filter by user feedback (positive/negative) |
| **Execution Time** | Filter by response time |
| **# Errors** | Filter by error count |
| **Time Range** | View data for past 1 day, week, month, etc. |

### Table Columns

| Column | Description |
|---|---|
| **User Name** | The user who made the query |
| **Session ID** | Unique session identifier |
| **Query ID** | Unique query identifier |
| **Question** | The question asked by the user |
| **Response** | The AI's response |
| **# Errors** | Number of errors encountered |
| **Exec. Time** | Execution time for the query |
| **Created Time** | When the query was made |
| **Feedback** | User feedback on the response |
| **Comment** | User comments on the response |
| **Deployed App** | The application where the query originated |

### Top-Right Actions

| Button | What It Does |
|---|---|
| **Hide/Show Filters** | Toggle the filter panel visibility |
| **Search** | Search across all queries |
| **Refresh** | Refresh data in real-time |
| **Time Range** | Select time period (1d, 7d, 30d, etc.) |
| **Columns** | Show/hide columns (11 available) |

### Use Cases

1. **Performance Monitoring**: Track execution times and identify slow queries
2. **Error Analysis**: Identify and debug queries that result in errors
3. **User Feedback Analysis**: Understand which responses users find helpful or unhelpful
4. **Usage Analytics**: Track which users and apps are most active
5. **Quality Assurance**: Review AI responses for accuracy and relevance
6. **Compliance Auditing**: Track all queries for regulatory requirements

---

## Tab 9 — Activity (Beta)

The **Activity (Beta)** tab provides an audit log and chronological timeline of meaningful changes made to AI context, agent configurations, metadata, data connections, integrations, and deployments across your workspace.

![Activity Beta Audit Timeline](/img/manual/activity-timeline.png)

:::note Beta feature
Activity is currently labeled **Beta** and may not be enabled in every deployment.
:::

:::info Activity vs. Observability
- **Activity** records **configuration and context changes** (what was edited, added, removed, enabled, or deployed).
- **Observability** records **AI queries, responses, feedback, errors, and performance** (how the AI answered user questions).
:::

### Key Capabilities

- **Troubleshoot AI Behavior:** Trace sudden changes in query accuracy to recent modifications in prompts, few-shots, business concepts, or table scopes.
- **Audit Deployments:** Verify what context, integrations, or data scopes changed before or after publishing a ChatApp.
- **Governance & Compliance:** Review who made specific modifications and export full audit records to CSV.

### Accessing Activity

You can open Activity in two ways:
1. **From Context Flow:** Open **Context Flow** in the left navigation and select the **Activity (Beta)** tab.
2. **From contextual shortcuts:** Supported areas (Prompts, Few-Shots, Concepts, Memory, Metadata) include an **Activity** shortcut that opens Activity pre-filtered to that item.

### What Activity Tracks

Activity focuses on meaningful changes to workspace configuration, AI context, data setup, and deployments:

| Category | Examples of changes tracked |
|---|---|
| **Prompts** | Prompt edits and restores, test cases, custom model settings, agent preferences and configuration |
| **Skills** | Workspace version saves, skill restores, enablement changes |
| **Few-shots** | Create, edit, delete, bulk deletion, restore, agent-submitted examples |
| **Concepts** | Create, edit, delete, restore, agent-submitted concepts |
| **Instructions** | Use-case summary updates and restores |
| **Semantic metadata** | Table and column metadata, chat enablement, calculated fields, relationships, semantic-layer restores, completion summaries |
| **Data products** | Product creation and updates, SQL edits, names and formats, refresh modes, schedules |
| **Documents** | Upload and delete, metadata and rename, processing/OCR settings, generated summaries, resets |
| **Memory** | Workspace, ChatApp, and user memory configuration; universal instructions; schedules; import confirmation |
| **Cached questions** | Create and delete, status updates, bulk changes |
| **Integrations** | MCP connector changes, MCP tool permissions, credential-rotation metadata |
| **Deployments** | ChatApp context, content, agent, tool, integration, data, and memory scopes; create, redeploy, revert, disable, enable, and import baseline |
| **Data sources** | Source-table selection, creation, and deletion; connection changes; Fivetran setup and table selection |
| **Workspace settings** | Data and agent scope, response structure, glossary, document instructions, retrieval, database summary, web/chat domains |

- **Operational output is intentionally excluded:** job runs, query outputs, vector internals, and execution logs are tracked in Observability and Jobs, not Activity.
- **No-op saves do not create events:** saving without a meaningful change does not create a context event.

### Understanding Coverage

Click the **Activity coverage** help icon (`?`) in the toolbar to view what is tracked in your current deployment:

![Activity coverage dialog showing Tracked, Partial, and Untracked areas](/img/manual/activity-coverage.png)

- **Tracked:** The listed areas are recorded in the current deployment.
- **Partial:** Some, but not all, related areas are recorded.
- **Untracked:** The category is not recorded in the current deployment.

### Using the Activity Interface

#### Toolbar & Filters

| Control | What It Does |
|---|---|
| **Show / Hide filters** | Toggles the filter sidebar and displays the active-filter count. |
| **Search** | Searches event names and summaries. Results update as you type. |
| **Refresh** | Reloads the timeline with the latest events. |
| **Export CSV** | Downloads matching events as `activity.csv` (up to 10,000 events). |
| **Time range** | Presets from **15m** to **90 days**, plus **Custom** date/time ranges. |
| **Coverage (`?`)** | Opens the Activity coverage dialog. |

Filter by **Category**, **Entity type**, **Action** (*Create*, *Update*, *Delete*, *Restore*, *Enabled*, *Disabled*, *Baseline*), **Changed by**, and **Actor type** (*User*, *Agent*, *Service*, *System*).

#### Reviewing Changes (Diff Drawer)

Click any row in the timeline to open the **Change details** side drawer:
- **Simple values:** Shown as `before → after`.
- **Lists:** Highlights additions and removals.
- **Long text & prompts:** Displayed as an inline text diff.
- **Structured objects:** Formatted views for deployment scopes, data scopes, agent scopes, MCP permissions, and memory records.
- **JSON comparison:** Click **View complete JSON comparison** to inspect raw recorded diffs.

:::note Read-only
Activity is strictly an audit log. To revert a change, restore or edit the configuration in the original tool. When restored, a **Restore** event is logged in Activity.
:::

#### Privacy & Automatic Redaction

- Sensitive credentials, API keys, passwords, tokens, OAuth payloads, and connection strings are automatically redacted from both the UI and CSV exports.
- Personal memory and preferences are visible only to the affected user and workspace administrators.

---

## How It All Works Together

Here's a complete example of how Context Flow components work together:

### Scenario: User asks "What's our customer churn this quarter?"

1. **Orchestration Agent** receives the question
2. It checks **Universal Instructions** (Memory tab) for global rules
3. The system first checks the **Cache** for similar previously-answered questions
4. If not cached, it routes to **MetaData Analysis** to find relevant tables
5. **MetaData Analysis** checks the **Metadata** tab (including Use Case Summary) and finds `customers`, `subscriptions` tables
6. The system checks the **Concepts** tab and finds a "Customer Churn" concept definition
7. It checks **Few-Shots** for similar questions that have been answered before
8. **Data Analysis** agent writes a SQL query using:
   - The concept definition (how to calculate churn)
   - The metadata (which tables/columns to use)
   - Any matching few-shot examples
9. The query runs and returns results
10. The answer is formatted and returned to the user
11. The interaction is logged in **Observability** for monitoring and analysis

---

## Best Practices

### For Agent Prompts
- Keep prompts concise and specific
- Include examples of expected behavior
- Test changes with real questions before deploying

### For Few-Shots
- Create few-shots for your most common questions
- Include variations of how users might ask the same thing
- Run "Run All" periodically to catch broken examples
- Use tags to organize few-shots by topic or domain

### For Concepts
- Define ALL your key business metrics
- Be specific about calculation methods
- Include edge cases (e.g., "exclude returns from revenue calculations")

### For Metadata
- Write clear, business-friendly descriptions for every table
- Keep descriptions up-to-date when schemas change
- Use consistent domain classifications
- Document the Use Case Summary to provide business context

### For Cache
- Let frequently-asked questions build up naturally in the cache
- Monitor cache hit rates to understand effectiveness
- Clear outdated cache entries when underlying data changes

### For Memory
- Regularly review memory entries per user or ChatApp to ensure learned facts remain accurate
- Adjust retrieval similarity thresholds if irrelevant memories are being retrieved
- Tune background sync schedules according to query volume and resource availability

### For Jobs
- Schedule resource-intensive indexing and shortlisting jobs during off-peak hours
- Inspect Run Logs immediately after workspace promotions or large schema migrations to ensure vector indexing completed
- Use the Asset Schedule Graph to check dependency chains before re-running pipelines

### For Observability
- Review feedback regularly to identify improvement areas
- Monitor execution times to catch performance issues
- Use filters to focus on specific apps or user groups
- Export data periodically for trend analysis

### For Activity (Beta)
- Review Activity after important updates to prompts, metadata, data scope, integrations, or deployments to confirm what changed
