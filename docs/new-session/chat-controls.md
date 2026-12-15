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

Explicitly select the **Python Code** tool to execute data analysis code with **Data Exploration**; `Python Code` is excluded from default tools and only runs when explicitly selected (selecting it also enables workspace file access).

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

## Response Config

**Where to find it:** Chat toolbar → **Agents** → **Response Config** (also available in **Context Flow → Agent Configurator → Prompts**).

Use **Response Config** to control which structured elements appear in AI responses, such as **Charts**, **Data Tables**, **Cards**, **Use Query**, **Language Detection**, and **Suggested Questions**.

### Suggested Questions

- **Default:** Inactive (off) for both workspace sessions and newly deployed ChatApps.
- **When enabled:** After answering a question, the assistant displays a **Suggested follow-ups** list below the response action bar with relevant next questions you can click to ask immediately.
- **Visibility rules:** Suggested follow-ups appear only on the **latest completed turn** and are automatically hidden on earlier turns, archived sessions, shared conversation links, and PDF exports so conversation history stays uncluttered.

## Interactive Clarification Prompts

When a question is ambiguous or missing a key detail (such as a metric definition or time range), the assistant renders a dedicated **Clarification** card outside the standard **Response** box:

- Selectable option pills appear beneath the clarification question on the **latest turn**. Clicking an option immediately sends a follow-up turn carrying your original question, the clarification prompt, and the selected choice.
- You can also ignore the pills and type a custom answer in the chat input.
- On earlier turns, archived sessions, shared links, and PDF exports, the **Clarification** card stays visible with non-interactive pills so the conversation history remains clear.

## Other Controls

- Type **`@`** to select a table, file, or concept explicitly.
- Type **`/`** to choose a guided prompt template.
- Use the **paperclip** to attach a CSV, spreadsheet, PDF, or other supporting file.
- Use the **microphone** to dictate a question when voice input is configured.
