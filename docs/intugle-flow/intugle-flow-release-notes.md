---
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Intugle Flow — Release Notes

**Range:** `v1.0.3` → `v1.14.0`  
**Commits:** 7,164 (1,302 features, 3,403 fixes)  
**Date span:** 2024-06-24 → 2026-12-01  
**Latest tag:** `v1.14.0`

Intugle Flow is a customised fork of Langflow — a visual low-code platform for building AI agents, RAG pipelines, and multi-agent workflows. These release notes are organised by feature area so you can find what changed regardless of which version introduced it.

<Tabs>
  <TabItem value="release-notes" label="Release Notes" default>

## 🧠 Agentic canvas & workflows

### Agent component & tool mode
- **Tool Mode** lets any component act as a tool for an agent. Toggle it on any node and the agent discovers it automatically.
- **Multi-model agent support** — single Agent component works with OpenAI, Anthropic, Groq, AWS Bedrock, NVIDIA, WatsonX, Ollama, and more.
- **SimpleAgentComponent** for lightweight single-turn agents; **ALTK Agent** with tool validation.
- **Flow Builder Assistant** — describe what you want in natural language and it updates the canvas in real time.
- **Agentic UX** — conversation-first canvas with inline tool results and content-block streaming.
- **Human-in-the-loop** — durable background execution with suspend/resume. Agents pause for approval and resume with context intact.

### Workflow execution
- **v2 Workflow API (GA)** — sync and stream endpoints with content-block frontend renderer. Submit background runs, poll status, and read results.
- **Durable background execution** — store + default backend. Jobs survive restarts.
- **Multi-worker serving** with per-request isolation for `lfx serve`. Cross-worker cancel and polling watchdog for Redis-backed builds.
- **Loop component** — isolated subgraph execution with message input support.
- **Dependency-ready DAG scheduling** (opt-in) — components execute as soon as their dependencies resolve.
- **Scheduler snapshot history retention** (opt-in).

### Canvas & inspector
- **Inspector panel** evolved into a full parameter manager — see every input, override defaults, and trace value sources.
- **Minimize/expand nodes** on the canvas.
- **Dynamic component outputs** — outputs update based on configuration without rebuilding.
- **Parameter manager** with search, filter, and batch edit.
- **Playground** with auth gate, session persistence, and token display for shared flows.

---

## 🧩 Integrations & model providers

### Unified model providers
- **Dynamic model discovery** — models listed from provider metadata, not hard-coded constants.
- **`available_models`** populated from configured providers on every canvas load.
- **Global variable model overrides** — per-flow model selection without editing nodes.
- **OpenAI Compatible** as a first-class unified provider — connect any OpenAI-compatible endpoint.
- **Azure AI Foundry** in unified provider setup.
- **Extension bundles can register model providers.**

### Component bundles (150+ integrations)

| Category | Providers & bundles |
|---|---|
| **LLMs** | OpenAI, Anthropic, Google (Gemini), Azure, AWS Bedrock, Groq, NVIDIA, WatsonX, Ollama, Maritalk, LM Studio, LiteLLM |
| **Vector stores** | Milvus, OpenSearch, PGVector, Valkey, IBM DB2, Cassandra/AstraDB, Pinecone, Qdrant, Chroma |
| **Tools** | WikiData, YFinance, YouTube transcripts, JSON Cleaner, Firecrawl, Exa Search, MrScraper, OrcaRouter, Olostep, PopNow, SocialScrape, Keenable |
| **Enterprise** | IBM agentic bundle, Confluent/WatsonX.data (IBM Streamhouse), Atlassian Confluence, CrewAI |
| **Partner** | EmpirioLabs, PaddleOCR, Openlayer, Guardrails, OpenRAG |
| **Data** | Google OAuth, S3 file storage, file upload merge, custom download node |

---

## 🔌 MCP & A2A protocols

### MCP (Model Context Protocol)
- **Expose flows as MCP tools** — external agents and IDEs discover and call them.
- **MCP servers persisted in database** — survive restarts, no file config needed.
- **Per-server provisioning** — each flow declares what its MCP servers need.
- **Scoped tool caches** per Langflow session.
- **MCP timeout configuration** and lock enforcement.
- **Deploy a project's own MCP servers** like external ones.
- **Hide denied tools**, accept shared caller keys.

### A2A (Agent-to-Agent)
- **Native A2A protocol support** — agents call agents across services.
- **Outbound call tracing** with spans emitted at the call site.
- **End-user identity propagation** across the serving plane.

---

## 📚 Knowledge Bases & memory

### Knowledge Bases
- **PDF and DOCX ingestion** with polymorphic job tracking.
- **Chunk staging** — deploy chunks staged until the deployment commits.
- **Per-job chunk counting and reading** — see exactly what was ingested.
- **No-sidecar storage** — KBs and MBs no longer need disk links.
- **PGVector Collection/Indexes** separated per KB and MB.
- **Native KB replacement** for AstraDB in Vector Store RAG starter.
- **Smart column ordering** and clean-output toggle for Split Text component.

### Memory
- **Semantic memory retrieval** with configurable embedding models.
- **Per-user memory scoping** with end-user identity headers.
- **Memory import/export** across workspaces.
- **Preprocessing instructions** with inline documentation links.

---

## 🏢 Enterprise & security

### Authentication & SSO
- **WorkOS SSO** — sign in with your identity provider.
- **SHA-256 hash-based API key lookup.**
- **Anonymous PUBLIC authorization** — share flows without authentication.
- **API key usage counted atomically** under concurrent requests.

### Access control
- **RBAC permission gating** via `/authz/me/permissions`.
- **Admin gates** — custom component creation restricted to admins.
- **IAM policy enforcement** — table and document scope for agents.
- **Per-resource access exceptions.**
- **Deletion hooks** let plugins refuse deletes and clean up.

### Security hardening
- **SSRF protection** for API requests.
- **IP-based rate limiting** on login endpoint.
- **Credential masking** in component traces.
- **Custom component execution override** (block via env variable).
- **Embedded mode** with configurable flags and UI hiding.
- **MCP lock enforcement.**
- **ToolGuard** — policy component for tool protection.
- **Code interpreter components** gated behind admin flag.
- **Kafka plugin settings reserved** — not overridable by flows.
- **Component logging policy enforced.**
- **Git clone URL authority validation.**

### Audit & compliance
- **Application audit log** for flows and projects.
- **Durable audit persistence.**
- **Trusted represented audit identity** recorded.
- **GDPR data subject erase and requests.**
- **Telemetry exports** through Segment.
- **OTLP doctor** to confirm telemetry delivery.

---

## 📦 Deployments & lifecycle

### Deployment
- **Guided deployment wizard** with version selection, credential allow-list, and pre-checks.
- **Deployment tweak policy** — control what can be changed at deploy time.
- **Graph-path tweak bypass closed.**
- **KB/MB dependencies resolved into deploy artifacts.**
- **Deploy button replacement** — a flow build can replace the whole canvas Deploy button.
- **Deploy can record a version without pruning.**

### Instance migration
- **Guided Settings → Migration page** for superusers with step-by-step wizard:
  destinations → secret key confirmation → pause/resume → database copy → knowledge base copy → file copy → copy decisions → progress reporting.
- **Write pause** for instance migration — changes held until migration completes.
- **Migration commands run as child processes** that outlive a request.

### Upgrade experience
- **Run upgrade checks from Settings.**
- **Database maintenance at top of upgrade reports.**
- **Compatibility page matches design review.**
- **Database maintenance mode.**

---

## 📊 Observability & telemetry

- **Traces v0** — first-class flow-run tracing with token-usage tracking.
- **Database spans**, A2A outbound call spans, MCP tool-call spans, flow-execution spans.
- **Leak-safe LLM-provider latency and error metrics.**
- **Structured logs for Grafana/Loki.**
- **OpenTelemetry** instrumentation and Prometheus metrics.
- **Cancel stats and active jobs exported.**
- **Langfuse v4 integration** with vector masking and gzip compression.

---

## 🎨 UI & UX

- **Sidebar redesign** with collapsible categories and component search.
- **Flow actions uplift** — cleaner canvas controls.
- **Content-block streaming visualization.**
- **Turkish frontend locale** (i18n via IBM Globalization Pipeline).
- **Announcement banner** with configurable types.
- **Dark theme** icon support across all components.
- **Accessibility (a11y)** improvements across the canvas.
- **Header logo and secondary navigation** customisation seams for brand overlays.
- **Custom model provider empty-state seam.**

---

## 🧪 Evaluations

- **Flow evaluations against datasets** — score every answer in a test run.
- **Evaluations enabled by default** (opt-out via `LANGFLOW_FEATURE_EVALS=false`).
- **Decision models** with Smart Router mode and standalone evaluators.
- **OpenRouter and TypeSafe decision model discovery.**

---

## 📋 Version history

| Version | Date | Key theme |
|---|---|---|
| 1.1 | 2024-11-13 | Agentic foundations, tool mode, global variables, 20+ new components |
| 1.7 | 2025-12-10 | Agentic UX, dynamic model discovery, MCP, Composio update |
| 1.8 | 2026-03-05 | Knowledge Bases, Traces v0, Guardrails, LiteLLM |
| 1.9 | 2026-04-14 | Deployments UI, i18n, Shareable Playground, ToolGuard |
| 1.10 | 2026-06-09 | Embedded mode, flow builder assistant, admin gates, structured logs |
| 1.11 | 2026-07-22 | A2A protocol, v2 workflows, durable execution, unified model providers |
| 1.12 | 2026-09-01 | Enterprise readiness, deployment safety, anonymous public auth, no sidecar KBs |
| 1.13 | 2026-10-22 | Guided migration wizard, KB staging, MCP provisioning |
| 1.14 | 2026-12-01 | Upgrade checks, plugin authz, evals by default, GA v2 API, scheduler retention |

**Total: 1,302 features, 3,403 fixes across 7,164 commits.**

---

## Related

- [Intugle 2.15.0 Platform Release Notes](../release-notes/2.15.0.mdx) — Latest platform microservice release (API, UI, Agent v2, Jobhandler, Scheduler).


</TabItem>
  <TabItem value="developer-release-notes" label="Developer Release Notes">

## Scope

Intugle Flow is a customised fork of [Langflow](https://github.com/langflow-ai/langflow). The fork adds 29 provider bundles, WorkOS SSO, Composio app connections, IBM bundles, and enterprise deployment tooling. The codebase lives at `https://github.com/Intugle/intugle-flow`.

## Version map

| Version | Date | Theme | Key PRs / commits |
|---|---|---|---|
| 1.1 | 2024-11-13 | Agentic foundations | Tool Mode, Agent component, global variables, dynamic outputs, sidebar redesign, 20+ new component bundles, OpenTelemetry, message DB migration |
| 1.7 | 2025-12-10 | Agentic UX & models | Agentic UI, dynamic model discovery, MCP server, ALTK Agent, S3 storage, SSRF protection, Composio update, SCARF telemetry |
| 1.8 | 2026-03-05 | KBs & traces | Knowledge Base ingestion (PDF/DOCX), Traces v0, Guardrails, LiteLLM, IBM agentic bundle, Openlayer, OSS plugin support, lazy-loading models |
| 1.9 | 2026-04-14 | Deployments & i18n | Deployment wizard, WatsonX Orchestrate, i18n (IBM Globalization), Shareable Playground, ToolGuard, SHA-256 API keys, Langflow SDK |
| 1.10 | 2026-06-09 | Embedded & admin | Embedded mode, Flow Builder Assistant, admin component gates, MCP lock, structured logs (Grafana/Loki), IP rate limiting, A2A groundwork |
| 1.11 | 2026-07-22 | A2A & v2 workflows | A2A protocol, v2 Workflow API, durable background execution, multi-worker `lfx serve`, unified model providers, extension bundle model registration, partner bundles |
| 1.12 | 2026-09-01 | Enterprise readiness | Deployment safety (tweak policy, artifact resolution), enterprise telemetry, anonymous public auth, end-user identity propagation, no sidecar KBs, RBAC foundations |
| 1.13 | 2026-10-22 | Guided migration | Instance migration wizard (destinations, backup, DB/KB/file copies), KB staging, MCP provisioning, audit log, GDPR erase, Segment telemetry |
| 1.14 | 2026-12-01 | Upgrade & plugins | Upgrade checks from Settings, plugin authz (file/MB/env/trigger/flow hooks), evals GA, GA v2 API, scheduler retention, Turkish locale, SocialScrape/PopNow/Olostep bundles |

## Breaking changes

### Component retirements (1.14.0)

| Retired component | Replacement |
|---|---|
| ALTK Agent (`ext:altk:ALTKAgentComponent`) | Replace with standard Agent component; reconfigure model and tools manually |
| Chroma Vector Store (`ext:chroma:ChromaVectorStoreComponent`) | Replace with supported Knowledge Base or remote vector store |
| Local DB (`ext:chroma:LocalDBComponent`) | Replace with supported Knowledge Base or remote vector store |
| Legacy Dotenv runtime component | Retired; use environment variable configuration |
| Astra Assistants | Removed to support latest docling package versions |

### Other breaking changes

- **Python 3.10 EOL** — Langflow 1.14 drops Python 3.10 support. Minimum is Python 3.11.
- **Langfuse v4** — Tracing integration migrated from v3 to v4. Requires new SDK and observation API.
- **`/executions` endpoint renamed to `/runs`** (1.9).
- **Text Input / Text Output** components marked as legacy (1.10).
- **Custom component import policy** tightened (1.14) — generated components have restricted access to internal services.
- **Kafka plugin settings reserved** — not overridable by user flows.
- **NVIDIA provider connections** pinned to validated addresses.

## Dev environment (current)

| Resource | Value |
|---|---|
| **Dev UI** | `https://flow-dev.intugle.ai` |
| **Namespace** | `langflow` (Kubernetes) |
| **Backend image** | `ontolitedevindiasouth.azurecr.io/intugle-flow-backend` |
| **Package version** | `1.13.5` (deployed), `v1.14.0` (latest tag) |
| **Auth** | WorkOS SSO |
| **Database** | PostgreSQL 18 in-cluster |
| **Vector storage** | 20 GiB Azure Disk PVC at `/app/vector-store/knowledge_bases` |
| **Repository** | `https://github.com/Intugle/intugle-flow`, branch `main` |

### Dev flags

```
LANGFLOW_AGENTIC_EXPERIENCE=true
LANGFLOW_ALLOW_CUSTOM_COMPONENTS=true
LANGFLOW_CUSTOM_COMPONENT_ADMIN_ONLY=false
LANGFLOW_BLOCK_CODE_INTERPRETER_COMPONENTS=false
```

These allow backend code execution for every authenticated dev user. Do not promote to staging without separate approval.

## Composio integration

The fork includes Composio SDK 0.16.0 for OAuth-based app connections:

| App | Status |
|---|---|
| Gmail | ACTIVE (1), EXPIRED (1) |
| Google Sheets | ACTIVE (1) |

Google Sheets **Search Spreadsheets** requires a Google Drive OAuth scope not present on the current connection — use a direct sheet read by spreadsheet ID as an alternative.

## Key configuration

| Env variable | Purpose |
|---|---|
| `LANGFLOW_AGENTIC_EXPERIENCE` | Enable agentic canvas mode |
| `LANGFLOW_ALLOW_CUSTOM_COMPONENTS` | Allow custom component uploads |
| `LANGFLOW_CUSTOM_COMPONENT_ADMIN_ONLY` | Restrict custom components to admins |
| `LANGFLOW_BLOCK_CODE_INTERPRETER_COMPONENTS` | Block Python REPL components |
| `LANGFLOW_MCP_BASE_URL` | Override MCP server base URL |
| `LANGFLOW_RATE_LIMIT_TRUST_PROXY` | Trust proxy headers for rate limiting |
| `LANGFLOW_FEATURE_EVALS` | Enable/disable flow evaluations (default: true) |

## Related

- [Intugle 2.15.0 Platform Release Notes](../release-notes/2.15.0.mdx)
- [Upstream Langflow v1.14.0 Release](https://github.com/langflow-ai/langflow/releases/tag/v1.14.0)
- [Intugle Flow GitHub](https://github.com/Intugle/intugle-flow)


</TabItem>
</Tabs>

---

[Back to Intugle Flow index](index.md)
