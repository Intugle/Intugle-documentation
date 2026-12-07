---
title: MCP Connectors & Tool Permissions
sidebar_position: 3
---

# MCP Connectors & Tool Permissions

**MCP Connectors** allow Intugle AI agents to interact with external tools, APIs, and systems using the open Model Context Protocol (MCP).

By configuring MCP connectors, your agents can perform external operations — such as opening a GitHub pull request, sending a notification in Slack, querying an external microservice, or running custom code — during a conversational workflow.

---

## Accessing MCP Connectors

1. Navigate to **Context Flow** in the left sidebar navigation.
2. Select **Agent Configurator**.
3. In the left sub-navigation, click **MCP Connectors** (`#/context-flow/agent-configurator/connectors`).

:::info Admin Access Required
Connecting external MCP servers and editing tool permissions requires Workspace Administrator privileges.
:::

---

## Connector Directory & Adding Connectors

The MCP Connectors page contains a directory of pre-configured connector integrations as well as the ability to connect custom MCP servers.

![MCP Connectors Directory and Custom Server Setup](/img/manual/mcp-connectors-overview.png)

### 1. Connecting a Pre-Built Connector
1. Locate the desired service tile in the connector directory.
2. Click **Connect**.
3. Provide the required service authentication credentials (API key, OAuth token, or base URL).
4. Save the connector.

### 2. Adding a Custom MCP Server
To connect an internal tool or proprietary MCP endpoint:
1. Click **+ Add Custom MCP Server** at the top of the directory.
2. In the setup dialog, configure:
   - **Connector Name:** A descriptive label (e.g., *Internal Billing API*).
   - **Server URL:** The HTTP/SSE streaming endpoint of your MCP server.
   - **Authentication:** Custom headers (e.g., `Authorization: Bearer <token>`).
   - **Transport Type:** Streamable HTTP or SSE.
3. Click **Test & Save**. Intugle will handshake with the server and automatically discover its available tools and JSON schemas.

---

## Tool-Level Permissions (Access Control)

External MCP servers often expose multiple tools, ranging from harmless read queries to dangerous write actions. Intugle provides granular **Tool-Level Access Control** to enforce the principle of least privilege.

### Configuring Tool Permissions

1. In the MCP Connectors list, select the connector you want to manage.
2. View the **Discovered Tools** list showing every tool advertised by the MCP server.
3. Toggle individual tool permissions:
   - **Enabled (Allowed):** Intugle agents are permitted to invoke this tool when answering questions.
   - **Disabled (Denied):** Agents are blocked from seeing or calling this tool.
4. Click **Save Permissions**.

### Example Scenario
When connecting a **GitHub MCP Server**:
- Allow: `search_repositories`, `get_file_contents`, `list_issues`
- Deny: `delete_repository`, `merge_pull_request`

This ensures agents can inspect repository code and documentation to answer user queries without the ability to modify production repositories.

---

## Auditing Connector Changes in Activity (Beta)

All connector additions, deletions, credential updates, and tool-level permission modifications are automatically recorded in the workspace audit log:

- Open **Context Flow** → **Activity (Beta)**.
- Filter by Category: **Integrations**.
- Review before-and-after diffs showing exactly which tools were enabled or disabled and which user made the change.
