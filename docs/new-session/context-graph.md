---
id: context-graph
title: Context Graph Explorer
sidebar_position: 2
---

# Context Graph Explorer

The **Context Graph Explorer** is an interactive, visual canvas that maps the entire structural and semantic knowledge model of your workspace. It connects raw database schemas, tables, and columns with business glossary concepts, few-shot examples, documents, cached questions, and deployed data products.

:::info Context Graph vs. Semantic Data Graph
- The **Semantic Data Graph** refers to the initial, step-by-step pipeline (profiling, glossary classification, relationship discovery, domain assignment) that analyzes your connected data.
- The **Context Graph Explorer** is the interactive visual tool in the **Agents Service** workspace where you inspect, search, filter, and navigate this enriched knowledge graph.
:::

---

## Accessing the Context Graph

1. In the left navigation, click **New Session** to open the Agents Service workspace.
2. Look at the top-right header of the canvas. Under **Graph type**, choose:
   - **Context Graph:** The multi-layered semantic knowledge graph showing all catalog entities, icons, and relationships.
   - **Legacy:** The traditional table-and-column ERD view.

If a Context Graph has not been built yet for the active workspace, you will see the prompt: **"Context Graph is ready to build"**. Click **Build Context Graph** to generate the initial graph representation.

![Context Graph Explorer in Agents Service](/img/manual/context-graph-explorer.png)

---

## Understanding Graph Nodes and Catalog Types

Nodes in the Context Graph are color-coded and display icons matching their catalog entity type:

| Node Type | Icon / Color | What It Represents |
|---|---|---|
| **Domain** | Purple boundary | High-level business groupings (e.g., *Sales*, *Marketing*, *Customer*, *Operations*) |
| **Table** | Blue node | Raw data tables linked from databases, warehouses, or file storage |
| **Column** | Gray child node | Columns belonging to a table. Folded inside tables by default |
| **Data Product** | Teal badge | Materialized views or structured query datasets created by agents |
| **Calculated Field** | Cyan tag | Formula-based derived columns computed across tables |
| **Concept** | Green node | Business metric definitions and glossary concepts from your Analytics Catalog |
| **Few-Shot Example** | Amber node | Curated question-and-answer training pairs used by agents |
| **Cached Question** | Slate node | High-frequency questions whose answers are saved in cache |
| **Document** | Orange icon | Uploaded PDFs, spreadsheets, or text files processed into vector chunks |
| **Database / Schema** | Base cluster | Underlying source database and schema containers |
| **Unlinked Nodes** | Outer ring | Concepts, questions, or examples that have not yet been tied to specific tables |

---

## Graph Freshness & Vector Status

The header bar of the Context Graph tracks the synchronization state between your workspace assets and the graph:

- **Built Timestamp:** Displays how long ago the graph was compiled (e.g., *Built 2 hours ago*).
- **Outdated (`stale`):** Indicated with an amber warning badge (*"Outdated · rebuild to sync with latest data"*). This appears when tables, glossary terms, or few-shots have been added or edited. Click the **Rebuild** button (🔄) to refresh.
- **Not Vectorized:** Indicated when node embeddings are missing. While un-vectorized, graph search matches labels and names only. Once vectorized, full natural-language semantic search is enabled.
- **Picking Icons:** While background jobs classify nodes, an icon progress counter indicates how many custom catalog icons have been resolved.

---

## Search & Semantic Discovery

At the top-left of the canvas is the **Search Context Graph** box:

1. **Text & Label Search:** Type any table name, column, or concept title to highlight matching nodes instantly.
2. **Semantic Search:** When the graph is vectorized, you can type conceptual questions (e.g., *"revenue calculations"* or *"customer churn metric"*). The system computes vector similarities and highlights the most semantically relevant nodes, even if the exact keyword does not match.
3. Select any result from the search dropdown to pan and center the canvas directly on that node.

---

## Filtering & Organizing the Canvas

The left-side **Filters & Legend** panel provides fine-grained controls to manage visual complexity:

### Type Filters
- **Show / Hide Types:** Click any entity type button (e.g., *Table (20)*, *Concept (6)*, *Document (5)*) to toggle its visibility on the canvas.
- **Solo Mode:** **Alt-click** (or **Option-click**) any type to hide all other node types and view only that specific entity category.
- **Fold / Unfold Columns:** Tables contain nested columns. Click **unfold all** to expand all tables into column trees, or **fold all** to collapse tables to compact single nodes.
- **Reveal Satellites:** Click **reveal all** next to Concepts or Few-shots to display satellite nodes branching out from their target tables.
- **Unlinked Nodes:** Toggle the **Unlinked nodes** button to show or hide the outer ring of floating glossary terms and unmapped cached questions.
- **Reset Filters:** Click **Reset** in the filter header to restore default visibility and clear custom search highlights.

---

## Interactive Exploration & Focus Mode

### 1. Selecting and Inspecting Nodes
- Click any node to select it and open the **Node Inspector Drawer** on the right.

![Context Graph Node Inspector and Relationships](/img/manual/context-graph-node-inspector.png)

- The inspector reveals:
  - Full catalog metadata, description, and source table.
  - Column data types and semantic tags.
  - Connected primary/foreign key relationships.
  - Associated few-shots and glossary concepts.
- Click **Center** in the inspector to bring the node to the exact middle of the screen.

### 2. Focus Mode (1-Hop & 2-Hop Neighborhoods)
When analyzing a complex schema, Focus Mode eliminates background distraction:
1. In the Node Inspector, click **Focus**.
2. The canvas isolates the selected node and its direct connections:
   - **1 hop:** Shows only immediately connected tables, columns, and concepts.
   - **2 hops:** Expands the view to secondary neighbors.
3. Toggle the **Eye** icon to show the rest of the workspace graph faded in the background, or hide background nodes completely.
4. Press **Esc** or click the **✕** button on the focus bar to exit focus mode.

### 3. Pinning Highlights
- Hold **Shift** and click multiple nodes to pin visual highlights.
- Pinned nodes remain highlighted while you adjust filters or pan across the canvas, making it easy to compare entities across different domains.
- Press **Esc** or click **Clear** in the pinned counter to reset highlights.

### 4. Canvas Navigation & Shortcuts
- **Pan:** Click and drag the canvas background.
- **Zoom:** Use the mouse wheel or click the **Zoom In (+)** / **Zoom Out (−)** controls.
- **Fit to View:** Click the **Fit (F)** button or press the **F** key to automatically scale and center the entire graph in your viewport.
- **Keyboard Shortcuts:** Click the **?** button in the bottom-right corner to view all keyboard navigation shortcuts.
