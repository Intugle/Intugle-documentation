---
title: MCP Server Configuration
sidebar_position: 2
---

# MCP Server Configuration

This guide shows how to connect MCP clients (Claude Desktop, Cursor, etc.) to Intugle.

## Video Tutorial

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%'}}>
  <iframe 
    style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
    src="https://www.youtube.com/embed/UOUSEkn5tK8" 
    title="MCP Integration Tutorial"
    frameBorder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowFullScreen>
  </iframe>
</div>

## Getting Credentials

You can connect external MCP clients to Intugle in two modes:

### Mode 1: Developer MCP (Dev Agents) — Recommended for Developers
To connect your local AI development environment (Cursor, Claude Desktop) to your workspace agents:

![Developer MCP Server Configuration](/img/manual/developer-mcp-server.png)

1. Navigate to **Context Flow** → **Agent Configurator** → **MCP Server**.
2. **Exposed Dev Agents:** View and select which agents and tools are exposed to your local client (such as *Data Analysis*, *Metadata Exploration*, or connected external tools).
3. **Copy MCP URL:** Copy your workspace MCP endpoint (e.g., `https://dev.intugle.ai/mcp`).
4. **Generate / Copy API Key:** Click **Generate API Key** (Workspace Administrator required). Copy the bearer token.
5. **Ready-to-Use Config:** Copy the pre-generated JSON snippet directly into your local client configuration.

:::warning API Key Invalidation
Regenerating an MCP Server API key immediately revokes the prior key and disconnects all external client sessions using that credential.
:::

---

### Mode 2: Deployed ChatApp MCP — For Production Client Integrations
To connect an MCP client to a specific, production-deployed ChatApp:

1. On the **Homepage**, locate the deployed ChatApp card under **Deployed Apps**.
2. Click **⋯ (three dots)** → **Settings** (or open the deployment wizard).
3. Open the **MCP Configuration** panel.
4. Copy the ChatApp-specific **MCP URL** and **API Key**.

---

![MCP Configuration Panel](./images/mcp-config-panel.png)

The MCP Configuration panel provides:
- **MCP URL**: Your endpoint (e.g., `https://dev.intugle.ai/mcp`)
- **API Key**: Your JWT token (masked, with copy button)
- **Expiration**: Token expiry timestamp
- **Authentication**: Required `Authorization: Bearer <api-key>` header
- **Optional Headers**: `x-session-id` and `x-extra-params`
- **MCP Client Configuration**: Pre-built JSON blocks for Claude Desktop and Cursor

## Client Setup

### Claude Desktop

Edit your config file:
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "intugle": {
      "url": "https://your-instance.intugle.ai/mcp/",
      "transport": "streamable-http",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

### Cursor IDE

1. Open **Settings** → **MCP Servers**
2. Click **Add Server**
3. Configure:
   - **Name**: `Intugle`
   - **URL**: Your MCP URL
   - **Transport**: `streamable-http`
   - **Headers**: `Authorization: Bearer YOUR_API_KEY`

---

## Request Reference

### Headers

| Header | Required | Description |
|--------|----------|-------------|
| `Authorization` | **Yes** | `Bearer <JWT_TOKEN>` |
| `x-session-id` | No | Custom session ID (overrides default) |
| `x-extra-params` | No | JSON object with extra parameters |
| `x-cache-payload` | No | Cache configuration (see below) |

#### x-cache-payload Format

```json
{
  "deterministic_cache": true,
  "cache_id": "optional-cache-key"
}
```

### JWT Token Claims

Your API key is a JWT token containing:

```json
{
  "subscription_id": 123,
  "subscription_uuid": "uuid-string",
  "user_id": 456,
  "chatapp_id": null,
  "exp": 1234567890
}
```

| Claim | Required | Description |
|-------|----------|-------------|
| `subscription_id` | **Yes** | Your subscription ID |
| `subscription_uuid` | **Yes** | Your subscription UUID |
| `user_id` | **Yes** | Your user ID |
| `chatapp_id` | No | Specific ChatApp ID, or `"latest"` for most recent |
| `exp` | **Yes** | Token expiration timestamp |

---

## Tool Reference

### IntugleAgent Tool

Once connected, your MCP client can call the `IntugleAgent` tool.

**Tool Name**: `IntugleAgent`

**Description**: Agent for building data apps (data products, calculated fields, data relationships), talking with data and metadata (Data Analytics and Metadata exploration)

### Input Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `question` | `string` | **Yes** | A natural language question |

**Example Input:**
```json
{
  "question": "What were our total sales last quarter?"
}
```

### Example Questions

```
"Show me revenue by region"
"What tables are related to customers?"
"Create a chart showing monthly sales trends"
"Find the top 10 products by revenue"
"Build a calculated field for profit margin"
```

---

## Response Reference

### Output Structure

Responses contain a list of UI components plus metadata:

```json
{
  "output": [
    {
      "index": 1,
      "type": "markdown",
      "content": "## Sales Summary\n\nTotal: **$1.2M**",
      "status": "completed",
      "delta": false,
      "msg": null,
      "parentid": null
    }
  ],
  "execution_time": 2.5,
  "cache": "full",
  "cache_id": "abc123"
}
```

### Output Fields

| Field | Type | Description |
|-------|------|-------------|
| `output` | `array` | List of UI components |
| `execution_time` | `number` | Time taken in seconds |
| `cache` | `string\|null` | `"full"`, `"partial"`, or `null` |
| `cache_id` | `string\|null` | Cache identifier for reuse |

### UI Component Structure

| Field | Type | Description |
|-------|------|-------------|
| `index` | `number` | Component order |
| `type` | `string` | `"markdown"`, `"table"`, `"chart"`, or `"card"` |
| `content` | `string\|object` | Component content (varies by type) |
| `status` | `string` | `"partial"`, `"completed"`, or `"failed"` |
| `delta` | `boolean` | Whether this is a delta update |
| `parentid` | `string\|null` | Parent component ID |

### Component Types

#### Markdown

```json
{
  "type": "markdown",
  "content": "## Title\n\nYour **formatted** text here",
  "status": "completed"
}
```

#### Table

```json
{
  "type": "table",
  "content": {
    "data": {
      "columns": ["Customer", "Revenue"],
      "rows": [["Acme", 150000], ["Globex", 120000]]
    },
    "title": "Top Customers",
    "column_mappings": {},
    "allow_publish": false
  },
  "status": "completed"
}
```

#### Chart

```json
{
  "type": "chart",
  "content": {
    "chart_json": "{ ... vega-lite spec ... }",
    "title": "Revenue Trend",
    "chart_type": "line",
    "sample_data": {}
  },
  "status": "completed"
}
```

#### Card

```json
{
  "type": "card",
  "content": {
    "title": "Total Revenue",
    "description": "$1.2M",
    "icon": "dollar",
    "right_content": "+15%",
    "right_icon": "arrow-up"
  },
  "status": "completed"
}
```

---

## Session Management

- Sessions persist conversation context
- Each session is bound to a workspace
- Sessions timeout after inactivity (default: 15 seconds disconnect timeout)
- Use `x-session-id` header to maintain a specific session

---

## Error Handling

| Error | Cause | Solution |
|-------|-------|----------|
| `401 Unauthorized` | Invalid/expired token | Regenerate API key |
| `403 Forbidden` | No access to workspace | Check permissions |
| `408 Timeout` | Query took too long | Simplify query |

---

## Configuration Settings

Server-side settings (for reference):

| Setting | Default | Description |
|---------|---------|-------------|
| `MCP_TOOL_NAME` | `IntugleAgent` | Tool name |
| `MCP_CLIENT_DISCONNECT_TIMEOUT_MS` | `15000` | Disconnect timeout |
| `MCP_AUTHENTICATION_JWT_ALGORITHM` | `HS256` | JWT algorithm |
