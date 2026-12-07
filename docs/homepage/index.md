---
id: homepage
title: Home
sidebar_position: 1
---

# Home

The **Homepage** is the central hub of Intugle. It is the first screen you see after logging in. From here you can ask questions about your data, browse your deployed apps, and review past conversations.

![Homepage full view](/img/manual/01_home_full.png)

---

## 1. Left Sidebar Navigation

The sidebar runs along the left edge of every page. It gives you access to all sections of the platform at any time.

![Sidebar icons](/img/manual/01_home_sidebar.png)

| Icon | Label | What It Does |
|---|---|---|
| Intugle logo (top) | **Intugle** | Click to return to the Homepage from anywhere |
| Building icon | **Workspace** | Shows the current workspace; click to open workspace switcher |
| House icon | **Home** | Opens this Homepage |
| Database icon | **Data Connections** | Manage your connected data sources |
| `+` icon | **New Session** | Start a fresh AI chat session immediately |
| Chat bubble icon | **Sessions** | Browse all your past chat sessions |
| Gear icon | **Context Flow / Agents** | Agent configuration, prompts, and metadata |
| Sun / Moon icon | **Theme** | Switch between Light mode, Dark mode, or System theme |
| Card icon (bottom) | **Credits** | View your workspace credit balance and usage |
| User initials avatar | **Profile / Settings** | Workspace management and user account settings |
| `>` arrow | **Expand Sidebar** | Expand the sidebar to show full labels |

> **Tip:** Hover over any icon to see its name as a tooltip.

:::warning
The sidebar icons do not have text labels by default. Click the **`>`** arrow at the bottom to expand the sidebar and see full labels.
:::

---

## 2. Workspace Switcher

The top navigation header displays your active **Workspace** (e.g., `✦ Kritika Agrawal › B2B Technology ∨`). A workspace groups together all data connections, semantic layers, AI agents, deployed apps, and chat sessions for a specific project or business domain.

![Workspace dropdown showing all workspaces and Create Workspace](/img/manual/01_home_workspace_dropdown.png)

- Click the dropdown to search accessible workspaces, switch environments, or launch **+ Create Workspace**.
- For full details on workspace tenant architecture, lifecycle promotion, and import/export, see the dedicated **[Workspace Guide](../workspace/index.md)**.

---

## 3. Global Command Search (`Ctrl K` / `Cmd K`)

At the top-center of the homepage is the quick search bar: **"Search pages, sessions, settings... Ctrl K"**.

- Press **`Ctrl + K`** (Windows/Linux) or **`Cmd + K`** (macOS) from anywhere on the page to open the command palette.
- **Instant Navigation:** Jump directly to data connections, agent configurator, memory, sessions, or specific workspace settings without manually navigating menus.
- **Find Sessions:** Search past conversation titles and jump directly into a previous session.

---

## 4. Chat Input — "Start vibing with your data"

The large text box in the centre of the page is the core feature of the Homepage. Type any question about your business data here and Intugle will answer it using AI.

:::tip Quick Chat vs. Agents Service Studio
The Homepage chat is optimized for quick, ad-hoc natural language data lookups. For advanced analysis with the split-screen **Context Graph Explorer**, granular data filtering, and the **Deploy** button to create or update a ChatApp, use **[New Session: Agents Service Workspace](../new-session/index.md)**.
:::

![Chat input area](/img/manual/01_home_chat.png)

### 3a. Typing a Question

- Click inside the box labelled **"Ask anything • Type @ to reference data"**
- Type your question in plain English, for example:
  - *"What were the top 5 products sold last month?"*
  - *"How many support tickets were raised by delivery staff this week?"*
  - *"Summarise customer feedback from the last 30 days."*
- Press **Enter** or click the **↑ send button** on the right to submit

### Chat Controls and Data Sources

The same toolbar controls are available in both Homepage Chat and New Session. For the authoritative guide to **Agents**, **Scope**, `@` references, guided prompts, attachments, and voice input, see [New Session > Chat Controls](../new-session/chat-controls.md).

At the bottom of the chat box:

At the bottom of the chat box:

```
Data Sources:  📄 Files Uploaded (20)   +
```

- Shows all currently connected data sources available to the AI
- **Files Uploaded (20)** — 20 files are uploaded to this workspace
- Click **`+`** (Add new connection) to connect a database, API, or additional file source

---

## 5. Published Artifacts & Deployed Apps

Below the chat input is the applications and artifacts panel, which displays all published items built from your workspace data.

### Switching Views

```
⊕  Published Artifacts   |   ⊕  Deployed Apps   |   📄  Recent Sessions
```

- **Published Artifacts:** Shows all ready-to-use artifacts (ChatApps, Data Products, and Dashboards) configured for end-user access.
- **Deployed Apps:** Browse and manage deployed instances, versions, and deployment configurations.
- **Recent Sessions:** Review, resume, rename, or delete past conversation threads.

### Filter Tabs

| Tab | What It Shows |
|---|---|
| **ChatApps** | Conversational AI applications configured for end-users or internal teams |
| **Data Products** | Structured data pipelines and materialized views |
| **Dashboards** | Visual dashboards with pinned charts and real-time metric cards |

---

### 5a. Managing Multiple ChatApps

Intugle allows a single workspace to host **multiple independent ChatApps** (for example, a *Sales Intelligence Bot*, an *Internal HR Support Bot*, and a *Customer-Facing CX Assistant*).

![ChatApp Card in Deployed Apps](/img/manual/chatapp-card-overview.png)

Each ChatApp maintains:
- Its own **stable URL** based on the application name: `/#/s/<workspace-uuid>/chatapp/name/<app-name>`
- Dedicated **version history** (`v1`, `v2`, etc.) with the ability to revert to earlier deployments
- Independent **context scoping** (specific data tables, concepts, and documents)
- Isolated **user memory store**, preventing context leakage between different applications

#### ChatApp Card Details

Each ChatApp card displays:

| Field | Description |
|---|---|
| **App Name & Version** | Name of the ChatApp and active deployment version (e.g. *Marketing Insights Agent v266*) |
| **Type Badge** | Identifies the artifact as a *ChatApp* |
| **Status** | 🟢 *Published* = live and accessible |
| **Sharing** | *Shared* = accessible to authorized workspace members or external users |
| **Data Assets** | Count of data tables and documents available to the app |
| **Fewshots & Concepts** | Number of few-shot training pairs and business glossary terms bound to this app |
| **Configured FAQs** | Number of pre-configured sample questions available on the app welcome screen |
| **Capability Tags** | Enabled specialist agents (e.g. *Data Analyst*, *Web Search*) |
| **Deployment Timestamp** | Date and time of the latest deployment |

#### Actions on a ChatApp Card

Each ChatApp card provides immediate navigation and management controls:

- **Open in New Tab (↗ Button):** Click the dedicated external-link button in the upper-right corner of the card to launch the live ChatApp in a new browser tab.
- **Card Click:** Clicking anywhere on the main body of the card also launches the live application.
- **Three-Dots Menu (⋯):** Click the menu icon on the card to access administrative actions:

| Action | What It Does |
|---|---|
| **Edit** | Opens the ChatApp in a new browser tab with the settings drawer opened (`?openSettings=1`) to customize branding (logo, title, theme), FAQs, and voice input options |
| **History** | Opens the version history modal showing all past deployment versions, code and semantic diffs, and the option to revert to an earlier deployment |
| **Delete** | Soft-deletes the ChatApp. Soft-deleted apps are archived and retired from active endpoints without destroying historical audit logs |

---

#### Live ChatApp Interface

When users open a ChatApp, they enter a clean conversational interface designed specifically for asking questions about your business data:

![Live Deployed ChatApp Interface](/img/manual/chatapp-deployed-interface.png)

- **Left Sidebar:** Logo, expand/collapse toggle, **+ New Chat**, search past chats, link to **Dashboards**, and user profile.
- **Welcome & App Identity:** Custom app logo, greeting, and descriptive subtitle.
- **Quick-Start FAQ Cards:** Pre-configured query prompt tiles that users can click to immediately trigger common analytical questions.
- **Featured Boards:** Quick links to pinned dashboard boards (such as Sales Effectiveness or Revenue Pipeline).
- **Chat Input:** Natural language prompt box with voice transcription support (when enabled).

---

#### Customizing ChatApp Branding & Settings (Edit Mode)

Clicking **Edit** on a ChatApp card launches the visual customizer:

![ChatApp Settings and Visual Edit Mode](/img/manual/chatapp-edit-settings.png)

- **Responsive Viewport Previews:** Switch between **Desktop**, **Tablet**, and **Mobile** viewports to preview how the app looks across devices.
- **Branding Controls:**
  - **Theme:** Choose preset color themes (Classic, Dev Dark, Space, etc.).
  - **Background Graphics:** Toggle ambient gradient effects on or off.
  - **Greeting & Typography:** Customize the welcome heading and select corporate fonts.
  - **Logo & Avatar:** Upload custom brand logos and conversational bot avatars.
  - **Support Email:** Display a contact email for end-user help.
- **Interactive In-Place Editing:** Click directly on the title, description, or FAQ tiles to edit text inline. Click **+ Add tile** to create new suggested prompts.
- **MCP & A2A Integration:** Configure Model Context Protocol endpoints or Agent-to-Agent communication parameters for this specific deployed version.
- **Save & Publish:** Click **Save** to commit changes to the live deployment.

---

### 5b. Data Products

![Data Products tab](/img/manual/01_home_data_products.png)

To create a Data Product in chat, see [Step 8: Create a Data Product](../tutorial.md#step-8-create-a-data-product).

| Field | Description |
|---|---|
| **Name** | Product name (e.g. *Customer_360*, *SupplyChain_Control*) |
| **Execution status** | 🟢 *Completed* = pipeline ran successfully |
| **Semantic Graph** | *Synced* = metadata is up to date; *Pending* = still processing |
| **Rows / Columns** | Dimensions of the output dataset |
| **Exec Time** | How long the pipeline took to run |
| **DQ Score** | Data Quality score as a percentage |
| **Created by** | Who created the product and when |

---

### 5c. Dashboards

![Dashboards tab](/img/manual/01_home_dashboards.png)

Dashboards collect charts and tables from your AI sessions in one place. Pin a result while you are reviewing a response, then find the dashboard in **Homepage → Deployed Apps → Dashboards**.

:::info Permissions
- **Creating & Deleting Dashboards:** Requires Workspace Administrator privileges.
- **Editing Dashboards:** Workspace Administrators and the dashboard's original creator can add widgets, rearrange charts, and edit layout.
:::

#### Create a Dashboard From a Chart

1. Ask a question that returns a chart or table, such as `Show inventory levels by product as a bar chart`.
2. Hover over the chart header and select **Pin**. The button changes to **Pinned** after the chart is added to a dashboard.

![A chart with the Pin action](/img/manual/dashboard-pin-menu-empty-current.png)

3. In the **Pin to dashboard** menu, select **New dashboard**.
4. Enter a clear dashboard name, then select **Create & Pin**. This creates the dashboard and adds the current chart as its first widget.

![Name a new dashboard and create it](/img/manual/dashboard-create-and-pin-current.png)

#### Add More Charts to an Existing Dashboard

1. On another chart or table in a session, hover over its header and select **Pin**.
2. Select the dashboard name from the **Pin to dashboard** menu. The chart is added immediately.

![Select an existing dashboard from the Pin to dashboard menu](/img/manual/dashboard-pin-existing-current.png)

#### Find and Open a Dashboard

1. Return to the **Homepage**.
2. Select **Deployed Apps**, then select the **Dashboards** filter.
3. Select a dashboard card to open it. The card shows its name and widget count.

![Dashboard card in the Dashboards filter](/img/manual/dashboard-list-current.png)

When a dashboard is open, use **View** to review its widgets or **Edit** to arrange them. You can also open it immediately after creation from the dashboard tab that Intugle adds to your workspace.

![A dashboard with pinned chart widgets](/img/manual/dashboard-created-current.png)

---

## 6. Recent Sessions

![Recent Sessions](/img/manual/01_home_recent_sessions.png)

Click **Recent Sessions** to see a table of all your past chat conversations.

| Column | Description |
|---|---|
| **ID** | Unique session number (e.g. *#2208*) |
| **Session** | The first message or topic of that session |
| **Created At** | Date and time the session was started |
| **Actions (⋯)** | Options to resume, rename, or delete |

- Use the **Sessions per page** dropdown (bottom right, default: 10) to control how many rows are shown
- Use the **pagination arrows** to navigate through all sessions
