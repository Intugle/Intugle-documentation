---
id: connections
title: Page 2 — Data Connections
sidebar_position: 3
---

# Page 2 — Data Connections

The **Data Connections** page is where you connect Intugle to your data sources. Once connected, your data becomes available to the AI for querying, building apps, and creating data products.

![Data Connections — full page](/img/manual/02_connections_full.png)

---

## Page Layout

The page has two main sections:

1. **Your Connections** — existing data sources already linked to this workspace
2. **Add New Connection** — a grid of available data source types to connect

At the top, a **3-step wizard bar** shows where you are in the connection setup process:

```
① Connections  ──────  ② Configuration  ──────  ③ Datasets
```

| Step | What Happens |
|---|---|
| **1. Connections** | Choose the type of data source and provide credentials |
| **2. Configuration** | Select tables and columns to import |
| **3. Datasets** | Review the imported datasets before finishing |

Click **Continue to Semantic Graph →** (top right) once your connection is configured.

> **Note:** If you see the banner *"You don't have permission to manage connections. Contact Support"*, your user role does not have admin access. Contact your workspace administrator.

---

## Your Connections

![Your Connections section](/img/manual/02_connections_existing.png)

This section lists all data sources already connected to your workspace. Use the **Search here** box to filter connections by name.

Each connection card shows:

| Field | Description |
|---|---|
| **Source type** | The type of data source (e.g. *Azure Data Lake Gen2*) |
| **Dataset name** | The name of the connected dataset (e.g. *uat_saas_upload_79*) |
| **Tables** | Number of tables connected (e.g. *13*) |
| **Connected date** | When the connection was created (e.g. *Feb 2, 2026*) |
| **Datasets status** | 🟢 *completed* · 🔵 *running* · 🔴 *failed* — count of datasets in each state |

In the example above, the workspace has one connection:
- **Azure Data Lake Gen2** — dataset `uat_saas_upload_79`, 13 tables, connected Feb 2 2026
- **20 completed** datasets, 0 running, 0 failed

---

## Add New Connection

![Add New Connection — data source grid](/img/manual/02_connections_sources.png)

The lower section of the page lets you connect a new data source. Click any tile to begin the setup for that source type.

### Native Data Sources & Connectors

| Source | Description |
|---|---|
| **Knowledge Base** | Upload documents (PDF, Word, TXT, Markdown) or web links with configurable OCR and parsing |
| **Upload File** | Upload CSV, Excel, or parquet datasets directly to your workspace |
| **PostgreSQL & MySQL** | Connect directly to relational database instances |
| **Snowflake** | Connect to Snowflake cloud data warehouse schemas |
| **Databricks** | Connect to Databricks SQL Warehouses or Unity Catalog |
| **Salesforce Data Cloud** | Connect to Salesforce enterprise data objects |
| **Amazon Redshift** | Connect to AWS Redshift clusters |
| **Microsoft SQL Server** | Connect to on-premise or cloud SQL Server databases |
| **Google BigQuery** | Connect using service account keys (see [BigQuery Guide](./advanced/Connections/bigquery.md)) |
| **Oracle Database** | Connect to Oracle enterprise databases |
| **Cloud Object Storage** | Connect to **Amazon S3**, **Azure Blob Storage**, or **Azure Data Lake Gen2** (see [ADLS](./advanced/Connections/adls.md) and [Azure Blob](./advanced/Connections/azureblob.md)) |

### Fivetran Managed Connectors

Intugle includes an integrated connector directory powered by **Fivetran**, allowing instant connection to 100+ enterprise SaaS platforms and databases without writing custom ETL pipelines:
- **CRM & Marketing:** HubSpot, Salesforce Marketing Cloud, Marketo, Google Ads, Facebook Ads
- **Finance & ERP:** Stripe, QuickBooks, NetSuite, SAP, Xero
- **Productivity & Support:** Zendesk, Jira, ServiceNow, Intercom, Asana
- **E-Commerce:** Shopify, WooCommerce, Amazon Seller Central

Search for any SaaS application in the connector search bar to launch the guided Fivetran authentication and sync flow.

---

## Document Processing & OCR (Knowledge Base)

When adding unstructured documents to your Knowledge Base, Intugle performs automated text extraction, chunking, and semantic vector indexing.

![Document Processing Configuration](/img/manual/knowledge-base-processing-config.png)

### Processing Configuration

Click **Configure Processing** (or the edit icon in the documents table) to customize extraction parameters:

1. **Parser Selection:**
   - **LlamaParse-Cloud:** High-precision cloud parser optimized for complex PDFs, financial filings, and multi-column tables.
   - **LiteParse-Open Source:** Fast, efficient parser for digital text documents, Word files, and standard PDFs.
   - **Visual Language Model (VLM):** Multimodal document parsing using vision models to transcribe diagrams, charts, and embedded visuals directly into structured context.

2. **Optical Character Recognition (OCR):**
   - For scanned PDFs, invoices, and image-based files, enable OCR to transcribe non-digital text.
   - **Supported OCR Engines:**
     - **Tesseract:** Lightweight, open-source OCR engine.
     - **Azure Document Intelligence:** Enterprise cognitive OCR from Microsoft Azure.
     - **AWS Textract:** Amazon Web Services optical character and form recognition.
     - **Google Document Intelligence:** Google Cloud DocumentAI OCR engine.

:::note PaddleOCR Removed
PaddleOCR is no longer supported and was retired in the multi-provider OCR service refactor.
:::

3. **Retrieval Type & Chunking Strategy:**
   - **Retrieval Type:** Configure **AgenticRAG** for dynamic agent-driven retrieval or standard semantic similarity matching.
   - **Chunking Strategy:** Token-based chunking with customizable **Chunk Size** (e.g., 512 tokens) and **Chunk Overlap** (e.g., 50 tokens) to optimize downstream agent reasoning.

### Document Management & Summaries

- **Document Details Panel:** Click any uploaded document to view file metadata, page count, processing status, and the AI-generated document summary.
- **Preview & Re-processing:** Preview original PDF pages directly in the browser. If a document failed during initial upload, click **Retry Processing** to rerun extraction.
- **Access Control:** Individual documents receive unique resource IDs (e.g., `local:id-xxxx`) and can be restricted to specific user groups via [Document Authorization](./advanced/authorization.md).

---

---

## How to Add a New Connection

1. Click the data source tile you want to connect (e.g. **PostgreSQL**)
2. Enter the **connection credentials** — host, port, database name, username, password
3. Click **Test Connection** to verify the credentials work
4. Click **Next** to go to **Configuration**
5. Select which **tables and columns** to include
6. Click **Next** to go to **Datasets**
7. Review the imported datasets and click **Finish**

Your new connection will appear under **Your Connections** and be available as a data source in the chat input on the Homepage.

---

## Semantic Data Graph

When a data connection is set up and processed, you can build a **Semantic Data Graph** using the Agents Service page — a visual map of all your tables and their relationships.

![Semantic Data Graph Agent](/img/manual/sdg-full-progress.png)

### Graph Visualization Elements

| Element | Description |
|---|---|
| **Center node** | Your data table (highlighted in the center) |
| **Connected nodes** | Individual columns branching from the table |
| **Node colors** | Different colors indicate different data types or classifications |
| **Lines between nodes** | Represent relationships between tables or column connections |
| **Granularity slider** | Switch between Table and Column level views |

### Pipeline Steps (shown during build)

The Semantic Data Graph agent walks you through these steps in a guided workflow:

| Step | What Happens | Example Result |
|---|---|---|
| **Table Selection** | Choose tables to include in the graph | 1 table selected |
| **Business Context** | Set your industry vertical (Retail, Healthcare, Finance, etc.) | Retail selected |
| **Data Profiling** | Analyze data quality and classify columns | 100% completeness, 5 Dimensions, 2 Measures |
| **Business Glossary** | Generate business term definitions | 7 terms classified |
| **Relationship Identification** | Find primary/foreign key relationships | 1 key, 0 links (single table) |

### Data Profiling Details

The Data Profiling step provides comprehensive analysis of your data:

![Data Profiling Results](/img/manual/sdg-data-profiling-detail.png)

| Metric | Description |
|---|---|
| **Dimensions & Measures** | Classifies columns as categorical (dimensions) or numeric (measures) |
| **Data Types** | Breakdown by type: Text, Integer, Float, Date & Time, Boolean, Others |
| **Completeness** | Percentage of non-null values across your data |
| **Uniqueness** | Percentage of unique values (helps identify potential keys) |
| **Overall Health** | Summary assessment: Good, Fair, or Poor |

Once complete: **"Semantic Data Graph Generated! You can now start exploring and analyzing your data."**

A chat input at the bottom lets you query the data directly from this view, with a **Deploy** button to publish what you build into an app.

:::tip Exploring Your Knowledge Graph
Once the initial Semantic Data Graph is generated, switch to the **Context Graph Explorer** on the Agents Service page to visually inspect domains, tables, business concepts, few-shot examples, documents, and unlinked nodes. See the [Context Graph Explorer Guide](./advanced/context-graph.md).
:::
