---
id: new-session
title: Page 3 — New Session
sidebar_position: 4
---

# Page 3 — New Session

Clicking the **`+` (New Session)** button in the sidebar starts a fresh AI chat session. This is the fastest way to begin a new conversation with your data without going back to the Homepage first.

![New Session button in sidebar](/img/manual/04_new_session_full.png)

---

## How to Start a New Session

1. Click the **`+` icon** in the left sidebar (labelled *New Session* on hover)
2. A blank session opens immediately — ready for your first question
3. Type your question in the chat input and press **Enter**

---

## What Happens When You Start a New Session

- A new unique session ID is created (e.g. *#2209*)
- The session inherits the currently active **workspace** and **data sources**
- The **agents** and **scope** settings from your last session are carried over by default
- You can adjust agents and scope before or after asking your first question

---

## Session vs Homepage Chat

| | Homepage Chat | New Session (`+`) |
|---|---|---|
| Creates a new session | Yes | Yes |
| Shows Deployed Apps panel | Yes | No |
| Shows Recent Sessions panel | Yes | No |
| Faster to start | No | **Yes** |

> **Tip:** Use **New Session** when you want to start a fresh conversation quickly without navigating back to the Homepage.

---

## After the Session Opens

Once the session is open, the interface is the same as the Homepage chat input:

- Type **`@`** to reference a specific data table
- Use the **Agents** button to toggle which AI agents are active
- Use the **Scope** button to limit which data domains are searched
- Attach a file using the **paperclip icon**
- Submit with **Enter** or the **↑ send button**

All sessions are automatically saved and appear in the [Sessions](./sessions) page.

---

## Exploring the Context Graph in Your Session

In the session workspace (Agents Service), your conversational chat on the left is paired with the **Context Graph Explorer** on the right side of the screen. This allows you to visually investigate your workspace's semantic knowledge model while simultaneously asking data questions.

![Context Graph Explorer in Session Workspace](/img/manual/context-graph-explorer.png)

### Split Canvas & Resizing
- **Split-Screen Layout:** Ask natural language questions on the left while visually verifying data structures, tables, and business concepts on the right.
- **Resize & Collapse:** Drag the center divider to adjust panel widths, or use keyboard shortcuts:
  - **`Cmd + [`** (or `Ctrl + [`): Collapse the chat panel for fullscreen graph exploration.
  - **`Cmd + ]`** (or `Ctrl + ]`): Collapse the graph panel to focus entirely on conversation output.

### Context Graph vs. Legacy Graph
Use the toggle in the upper-right corner of the graph canvas to switch views:
- **Context Graph (Default):** Displays the multi-layered semantic knowledge graph, showing domains, tables, business concepts, few-shot training examples, cached questions, and attached documents.
- **Legacy:** Displays a traditional relational ERD diagram showing database tables and foreign-key links only.

### What the Context Graph Shows

The Context Graph unites all data assets and AI context onto a single visual canvas:
- **Tables & Columns:** Data sources connected to your workspace (blue nodes). Double-click a table to expand its columns.
- **Business Concepts:** Reusable metric definitions and glossary concepts from your Analytics Catalog (green nodes).
- **Few-Shot Examples:** Example Q&A training pairs used by agents (amber nodes).
- **Cached Questions:** Previously answered high-frequency questions (slate nodes).
- **Documents:** Uploaded PDFs, spreadsheets, or text files from your Knowledge Base (orange nodes).
- **Unlinked Nodes:** An outer ring highlighting orphaned concepts or questions not yet connected to specific database tables.

---

### Interactive Node Inspection & Focus Mode

Selecting any node on the canvas opens the **Node Inspector Drawer**:

![Context Graph and Node Inspector in Chat Session](/img/manual/context-graph-node-inspector.png)

1. **Reference Data with `@`:** When typing a question, type `@` to reference a table.
2. **Inspect Metadata:** Click any table or concept node to view data types, row/column counts, semantic tags, and foreign-key links.
3. **Focus Mode (1-Hop & 2-Hop):** In the inspector, click **Focus** to isolate the selected entity and its direct connections (1 hop) or secondary neighbors (2 hops), fading the rest of the workspace.
4. **Pin Highlights:** Hold **Shift** and click multiple nodes to pin visual highlights across different domains.
5. **Rebuild Graph (🔄):** If your team recently updated glossary concepts or database schemas in Prompt Flow, click the Rebuild button in the graph header to refresh the canvas and re-vectorize embeddings for semantic search.

For complete documentation on node types, filtering, semantic vector search, and keyboard shortcuts, see the [Context Graph Explorer Guide](./advanced/context-graph.md).

---

## Session & Agent Artifacts

During an active data conversation, queries, export tasks, and transformations may produce downloadable files, transformed spreadsheets, Python scripts, or SQL result extracts. These outputs are captured and stored as **Agent Artifacts** scoped to that specific conversation session.

![Agent Artifacts Panel in Chat Session](/img/manual/session-agent-artifacts.png)

### Accessing Artifacts
1. **Open an Active Session:** Artifacts are tied to an active session. Once a session has started or resumed, look at the top-right toolbar above the right-side canvas.
2. **Click Agent Artifacts:** Click the folder icon (**Agent Artifacts**) in the view switcher to open the artifacts workspace tab.
3. **Session Isolation:** Artifacts are strictly scoped to the active session. Switching to another conversation displays only the artifacts generated within that specific thread.

### Managing & Previewing Artifacts
- **Artifacts List:** The left pane lists all files and data extracts generated during the conversation.
- **Preview in Browser:** Click any artifact in the list to open an inline preview (including tabular data previews, CSVs, or text scripts).
- **Edit & Save Text Artifacts:** Supported text-based files (such as generated configuration snippets or query scripts) can be edited and saved directly within the preview editor.
- **Download:** Download any artifact locally to your workstation for offline analysis or reporting.
- **Refresh Artifacts:** Click the refresh button (🔄) in the artifacts panel header to check for newly completed file extracts.

---

## Response Feedback & Actions

After the AI generates a response to your question, you'll see several options to provide feedback, request corrections, or cache the response for faster future access.

![Response Feedback and Fix Me](/img/manual/response-feedback-fixme.png)

### Response Actions Bar

Below each AI response, you'll find:

| Element | Description |
|---|---|
| **Timestamp** | Shows when the response was generated (e.g., "May 13, 2026 • 06:15 PM") |
| **Total Time** | Execution time for the entire query (e.g., "Total: 58.64s") |
| **Fix Me** | Request the AI to correct or improve its response |
| **Thumbs Up** | Mark the response as helpful/accurate |
| **Thumbs Down** | Mark the response as unhelpful/inaccurate |

### Fix Me Agent (Interactive Response Correction)

When an AI answer or chart needs refinement, the **Fix Me** action launches a dedicated interactive correction workspace rather than just re-running the question.

#### How to Use Fix Me

1. Click the **Fix Me** button below the response.
2. The **Fix Me Dialog** opens alongside your original query and data output.
3. **Conversational Guidance:** Type specific instructions to the Fix Me agent (e.g., *"Exclude canceled orders from the total"*, *"Switch this bar chart to a 100% stacked chart"*, or *"Join with customer_dimension on account_id"*).
4. **Live Execution Steps:** The agent streams its diagnostic steps live, showing when it inspects metadata, modifies SQL logic, or reformulates chart specifications.
5. **Human Review Decisions:** If the agent identifies ambiguities in table joins or attribute selection, it displays an interactive review interrupt panel allowing you to select preferred columns or confirm calculations before continuing.
6. **Iterative Adjustments:** Review the updated preview. If needed, ask further tweaks within the same correction conversation.
7. **Reset to Original:** If a correction attempt deviates from what you want, click the **Reset** button to restore the original generated answer.
8. **Apply Changes:** Confirm the correction to update the response in your active session.

**When to Use Fix Me:**
- The SQL query logic needs specific domain filtering (e.g. fiscal dates or exclusion criteria).
- The chart visualization type or grouping needs adjustment.
- The AI selected a suboptimal table join or missed a specific business concept.
- You want to refine calculations before pinning the result to a dashboard.

### Providing Feedback

#### Cache Preference (Optional)

You can choose to cache the response for faster retrieval in the future:

| Option | Description |
|---|---|
| **Full Cache** | All results cached, instant playback on similar questions |
| **Partial Cache** | Some results cached, faster response time |

Click **Save Cache** after selecting your preference.

#### Feedback Comment

Use the text box labelled **"How can we improve this response?"** to:
- Explain what was wrong with the response
- Suggest improvements
- Provide context the AI might have missed

After typing your feedback, click the **thumbs up** or **thumbs down** icon next to the text box to submit.

### Why Feedback Matters

Your feedback helps improve Intugle's AI:
- **Thumbs up** signals the AI handled this type of query well
- **Thumbs down** with comments helps identify areas for improvement
- Feedback is used to refine prompts and few-shot examples
- Cached responses ensure consistent answers across users
