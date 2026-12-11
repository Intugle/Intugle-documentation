---
sidebar_position: 2
---

# Intugle Flow — Release Notes

**Range:** `v1.0.3` → `v1.14.0`  
**Commits:** 7,164 (1,302 features, 3,403 fixes)  
**Date span:** 2024-06-24 → 2026-12-01

Intugle Flow is a customised fork of Langflow. These release notes compile the major features, fixes, and breaking changes across all minor versions from the initial fork baseline to the current release.

---

## 1.1 — Agentic foundations (2024-11-13)

- Agent component with multi-model provider support (OpenAI, Anthropic, Groq, AWS Bedrock).
- Tool Mode for components — any component can act as a tool for an agent.
- Global Variables decoupled from components; reusable across flows.
- Dynamic component outputs and ContentBlock streaming in the playground.
- Sidebar redesign with collapsible sections, flow actions uplift, and new starter projects.
- New component bundle: CrewAI, NVIDIA, Maritalk, Milvus vector store, JSON Cleaner, YFinance, Atlassian Confluence, LM Studio, WikiData API, YouTube transcripts, Google OAuth, Firecrawl.
- OpenTelemetry instrumentation and Prometheus metrics.
- Messages migrated from monitor service into the database.
- Configurable async cache expiry and health-check endpoints.
- Flow download as `.zip`, upload folder mutation-based refactor.

## 1.7 — Agentic UX & dynamic models (2025-12-10)

- Agentic UX: conversation-first canvas with inline tool results.
- Dynamic model discovery system — models listed from provider metadata, not hard-coded constants.
- MCP server configuration with sanitisation for sensitive data.
- ALTK Agent with tool validation.
- Superuser support for running any user's flow.
- Flow run optimisation and improved dropdown UX.
- S3 file storage implementation.
- Loop component now accepts message inputs.
- Custom download node, append-to-file support, and SSRF protection for API requests.
- Composio toolkit updated: Slack fix, dark-theme icons, link-based initiation.
- SCARF telemetry for registered email addresses and component-input telemetry.

## 1.8 — Knowledge Bases & Traces (2026-03-05)

- **Knowledge Bases**: PDF and DOCX ingestion, job tracking, and enhancements to the KB UI.
- **Traces v0**: first-class tracing for flow runs, with token-usage tracking in responses.
- Guardrails component with inline documentation link.
- IBM agentic bundle and Openlayer integration.
- LiteLLM component for unified model access.
- OpenSearch update with raw search component and parameterised timeouts.
- Re-added OSS/enterprise plugin support with safe SSO migration.
- Lazy-loading for language model imports — faster cold starts.
- CPU-only PyTorch via `uv` sources, `requirements.txt` auto-generation.
- Smart column ordering and clean-output toggle for Split Text component.

## 1.9 — Deployments & i18n (2026-04-14)

- **Deployments page** with stepper UI, WatsonX Orchestrate integration, and `/runs` endpoint.
- **Internationalisation** — IBM Globalization Pipeline integration; Turkish locale scaffold.
- **Shareable Playground** with auth gate, session persistence, and token display.
- **ToolGuard** — policy component for tool protection.
- Secure deployment review: unique snapshot-to-version enforcement, duplicate tool-name validation.
- SHA-256 hash-based API key lookup.
- Variables `/detections` hardened to return only globals.
- WatsonX Orchestrate provider accounts and UI polish.
- MCP base URL config (`LANGFLOW_MCP_BASE_URL`), flow-event polling for real-time MCP activity.
- Custom component execution can be blocked via env variable.
- AstraDB replaced with native Knowledge Base in Vector Store RAG starter.
- Langflow SDK support added to release workflow.

## 1.10 — Embedded mode & admin gates (2026-06-09)

- **Embedded mode**: hide UI elements, control behaviour via flags.
- **Admin gates**: custom component creation restricted to admins; MCP lock enforcement.
- **Flow Builder Assistant** — real-time canvas updates from natural-language prompts.
- Structured logs for Grafana/Loki and IP-based rate limiting on login.
- Canvas deploy review flow improved.
- A2A protocol groundwork and v2 workflow API endpoints.
- Durable background execution schema (HITL suspend/resume).
- IBM DB2 Vector Store component; production-grade `lfx serve`.
- Variable-share-aware fetch and deduplication for authorisation.
- Inline documentation links and default session filter set to "All Sessions."
- DB migration validation in nightly builds.

## 1.11 — A2A protocol & v2 workflows (2026-07-22)

- **A2A protocol support** — agents can call agents across services.
- **v2 workflow endpoints** (sync + stream) with content-block frontend renderer.
- **Durable background execution** with store + default backend.
- **Multi-worker serving** with per-request isolation for `lfx serve`.
- MCP servers persisted in a database table.
- Inspector panel turned into a full parameter manager.
- **Unified model providers**: OpenAI Compatible, Azure AI Foundry, and extension-bundle model registration.
- Global variable model overrides; `available_models` populated from configured providers.
- JSON/Table/Text operations unified into a single Operations component.
- Partner bundles: EmpirioLabs, PaddleOCR, Exa Search.
- OpenRAG icon, Valkey vector store and chat memory.
- Extension bundles can register model providers.
- OpenTelemetry exports: cancel stats and active jobs.

## 1.12 — Enterprise readiness & deployment safety (2026-09-01)

- **Deployment safety**: KB/MB dependencies resolved into deploy artifacts; deployment tweak policy; graph-path tweak bypass closed.
- **Enterprise readiness**: telemetry exports, audit role/team/assignment mutations, SSO profile header seam, password form gate for overlays.
- **Anonymous PUBLIC authorization** — flows can be shared without authentication.
- **End-user identity propagation** across the serving plane.
- **Removed sidecar dependency** — KBs and MBs no longer need disk links.
- PGVector Collection/Indexes separated per KB and MB.
- Database spans, A2A outbound call spans, and run-execution telemetry.
- MrScraper, OrcaRouter, and Confluent/WatsonX.data bundles.
- Custom model provider empty-state seam.
- Queued run links back to the requesting request; opt-in multi-worker queue guard bypass.

## 1.13 — Guided migration & KB staging (2026-10-22)

- **Guided migration** — Settings → Migration page with step-by-step wizard:
  destinations, secret key confirmation, pause/resume, database copy,
  knowledge base copy, file copy, copy decisions, and progress reporting.
- **Knowledge Base staging** — deploy chunks staged until the deployment commits.
- **MCP server provisioning** — flows declare what their MCP servers need.
- Deploy can record a version without pruning; extensions can mark versions as retained.
- Header logo and secondary navigation customisation seams for brand overlays.
- Bundle consolidation: Account, Scraper API, and Web Search.

## 1.14 — Upgrade experience & plugin authorisation (2026-12-01)

- **Upgrade checks** — run from Settings; compatibility page matches design review; database maintenance at top of reports.
- **Plugin authorisation** — plugins can widen what a flow run may use (files, memory bases, triggers, child flows); deletion hooks let plugins refuse deletes.
- **Evaluations enabled by default**.
- **Deploy button replacement** — a flow build can replace the whole canvas Deploy button.
- Project activation prepares resources during typed activation; chunks counted and read per ingestion job.
- **GA of the v2 Workflow API**.
- Scheduler snapshot history retention (opt-in); dependency-ready DAG scheduling (opt-in).
- Trigger runs can select the host account; shared knowledge bases available to flow runs.
- Turkish locale in the frontend; SocialScrape, PopNow, and Olostep bundles.
- Protected flow versions marked instead of failing deletion.
- Trusted represented audit identity recorded.
- MCP server deployment like external ones; MCP tool caches scoped to Langflow sessions.

---

## Summary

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

---

[Back to Intugle Flow index](index.md)
