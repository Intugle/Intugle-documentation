---
title: MCP Overview
sidebar_position: 1
---

# MCP Integration Guide

The **Model Context Protocol (MCP)** is an open standard that allows AI assistants and developer tools to securely interact with data and execution environments.

Intugle supports MCP in two complementary directions:

1. **Intugle as an MCP Server (Dev Agents & Deployed ChatApps):** Connect local developer tools (Claude Desktop, Cursor, Zed) to your Intugle workspace agents or deployed apps.
2. **Intugle as an MCP Client (MCP Connectors):** Enable Intugle agents to call external MCP tools (GitHub, Slack, ticketing systems, internal APIs) under strict tool-level access permissions.

---

## Capabilities at a Glance

### 1. Developer MCP & Dev Agents
Connect your local IDE or desktop assistant directly to your Intugle workspace development agents:
- Query business datasets and run analytical SQL directly from Cursor or Claude Desktop.
- Inspect metadata definitions, table schemas, and business glossary concepts.
- Select which specific agents and tools (Data Analyst, Metadata Explorer) are exposed to your client.
- Generate and manage developer API keys from **Context Flow → Agent Configurator → MCP Server**.

### 2. MCP Connectors for Agents
Give Intugle agents access to external systems:
- Browse and install pre-built connectors or register custom enterprise MCP endpoints.
- Configure granular tool permissions (allow or deny specific tools per connector).
- Audit integration changes and tool permission grants through **Activity (Beta)**.

---

## Next Steps

- [MCP Server Configuration & Dev Agent](./mcp-server.md) — Connect Claude Desktop and Cursor to Intugle agents.
- [MCP Connectors Guide](./mcp-connectors.md) — Connect external tool servers and configure agent permissions.
