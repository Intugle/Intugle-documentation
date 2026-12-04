---
title: Chat Controls
---

# Chat Controls

Use the controls in the **New Session: Agents Service Workspace** chat toolbar to decide which AI specialists participate and which workspace data they may use.

## Agents

**Where to find it:** New Session chat toolbar → **Agents**.

![New Session Agents drawer showing active specialists and category controls](/img/manual/new-session-agents-drawer-current.png)

The **Agents** button shows the active specialist count, such as `6/10`. Open it to select the specialists used for the current session.

| Agent Group | Specialist | Role |
|---|---|---|
| **Semantic Data Graph** | Metadata Analysis, Link Discovery | Finds relevant schemas, columns, glossary definitions, and table relationships. |
| **Structured Data** | Data Analysis, Data Transformation | Generates SQL and reshapes or calculates results. |
| **Unstructured Data** | Web Search | Retrieves current public web context when it is needed. |
| **Document Search** | Knowledge Base Search | Searches uploaded documents and files. |

Turn off specialists that do not apply to the question. For example, disable **Web Search** when an answer must use only internal data. Click **Apply** to use your selection for the session or **Reset** to restore workspace defaults.

### Data Exploration & Code Execution

Explicitly select the **Python Code** tool to execute data analysis code with **Data Exploration**; `Python Code` is excluded from default tools and only runs when explicitly selected (selecting it also enables workspace file access). Runs that only generate SQL/tables or use workspace file tools without **Python Code** do not start a sandbox, while requests with charts enabled in response structure prestart the shared sandbox for chart generation.

## Data (Scope)

The current application labels this control **Data**. It limits the data assets available to the active agents. Use it to avoid unrelated tables, improve grounding, and keep analysis focused.

**Where to find it:** New Session chat toolbar → **Data**.

![New Session Data drawer showing scope controls for available workspace assets](/img/manual/new-session-data-scope-current.png)

| Scope tab | What it limits |
|---|---|
| **Domains** | Business areas such as Marketing, Sales, or Support. |
| **Tables** | Individual database tables. |
| **Apps** | Data context associated with a deployed app. |
| **Tags** | Assets marked with custom metadata tags. |

Select the required assets, click **Apply**, and verify the scope badge in the toolbar. Use **Select All** to include all assets or **Reset** to clear the selection.

## Other Controls

- Type **`@`** to select a table, file, or concept explicitly.
- Type **`/`** to choose a guided prompt template.
- Use the **paperclip** to attach a CSV, spreadsheet, PDF, or other supporting file.
- Use the **microphone** to dictate a question when voice input is configured.
