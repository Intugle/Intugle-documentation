---
title: Authorization & Policy Evaluation
sidebar_position: 2
---

# Authorization & Policy Evaluation

Intugle's authorization system controls data access to tables and documents:

- **Object-Level Security (OLS)** — which tables and columns a user can access
- **Row-Level Security (RLS)** — which rows within an accessible table a user can see
- **Document access** — which individual documents a user can access

Access is managed through **policies** assigned to users and groups. This document explains how policies work and how Intugle resolves conflicts when multiple policies apply.

:::warning Zero-Trust Default Behavior
Intugle enforces a **workspace-wide zero-trust (default-deny)** model as soon as **any policy** is created in the workspace—even an **empty policy** (`"statements": []`).

- **No policies in the workspace:** All tables, columns, and documents are accessible by default.
- **Any policy exists in the workspace:** Everything (all tables, columns, and documents) is **disabled by default** across the workspace. Users can only access resources explicitly granted by an `allow` statement.
:::

---

## 1. Understanding Policies

A policy is a JSON document containing one or more access rules (called **statements**). Each statement specifies:

- **What resource** it applies to (tables, columns, rows, or documents)
- **Whether to allow or deny** access
- **Optional conditions** (for row-level filtering)

### Policy Structure

Every policy follows this JSON structure:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.*"],
      "kind": "object"
    }
  ]
}
```

| Field | Description |
|-------|-------------|
| `version` | Policy schema version |
| `statements` | Array of access rules |
| `category` | Policy category (`"dac"` for tables and rows, `"document"` for documents) |
| `effect` | `"allow"` or `"deny"` |
| `resource` | Array of resource patterns or document IDs |
| `kind` | `"object"` for table/column or document access, `"row"` for RLS |
| `condition` | Filter predicates (RLS only) |

### Policy Placement

Policies can be attached to:

- **Users directly** — personal access rules for an individual
- **Groups** — shared rules inherited by all members

A user can belong to multiple groups, and each group can have multiple policies. Intugle combines all applicable policies to determine final access.

```
User
 ├── Direct Policies
 ├── Group A
 │    ├── Policy 1
 │    └── Policy 2
 └── Group B
      ├── Policy 3
      └── Policy 4
```

### Group Matching Rules

Groups also have a **Matching rules** field that accepts JSON rules evaluated using `python-rule-engine`. For A2A and MCP integrations, pass an input statement containing the values used to select a group for RLS. Intugle evaluates the statement against each group's matching rules and uses the matching groups' RLS policies. Matching rules select groups; unlike RLS `condition` filters, they do not filter rows directly. The input statement is also distinct from a policy `statements` entry.

For example, the following rules match when `customer` is `"gold"` **and** `cart.total` is greater than `1000`:

```json
{
  "all": [
    {
      "path": "$.customer",
      "value": "gold",
      "operator": "equal"
    },
    {
      "path": "$.cart.total",
      "value": 1000,
      "operator": "greater_than"
    }
  ]
}
```

For example, an input statement containing `{"customer": "gold", "cart": {"total": 1500}}` matches these rules, so the group's RLS policies can be applied.

Each `path` selects a value from the JSON data, `operator` specifies the comparison, and `value` is the value to compare against. Every rule in `all` must match for the group to match.

See the `python-rule-engine` documentation for [supported operators](https://github.com/santalvarez/python-rule-engine/blob/main/docs/operators.md) and [condition structures](https://github.com/santalvarez/python-rule-engine/blob/main/docs/rules.md) (including `all`, `any`, and `not`). The **Matching rules** field uses the condition object shown above; the library's full rule examples wrap conditions in `name` and `conditions` fields.

### Group Slug

Groups also have a **Slug** field used to map external identity groups to Intugle groups. For ChatApps using OIDC, a group slug matching a group passed in the user's JWT determines which group is applied.

---

## 2. Object-Level Security (OLS)

OLS controls access to tables and columns using **resource patterns**.

### Resource Patterns

| Pattern | Meaning | Example |
|---------|---------|---------|
| `*` | All tables and columns | Grant or restrict everything |
| `table.*` | All columns of a specific table | `phones.*` = entire phones table |
| `table.column` | Specific column only | `phones.price` = only the price column |

:::note Graph Tables Exception
Graph tables (tables containing nodes and edges) are an exception to standard OLS and RLS behavior. Only **table-level** restrictions work; **column-level** and **row-level (RLS)** rules do not work on graph tables.
:::

### Allow and Deny

OLS supports both `allow` and `deny` effects:

- **Allow** — grants access to the specified resource
- **Deny** — blocks access to the specified resource

When multiple statements apply to the same resource, Intugle uses **specificity** to resolve conflicts:

> **Rule**: A more specific pattern always wins, regardless of whether it's an allow or deny.

| Pattern | Specificity Level |
|---------|-------------------|
| `*` | Level 1 (broadest) |
| `table.*` | Level 2 |
| `table.column` | Level 3 (most specific) |

### OLS Examples

#### Example 1: Grant Access to All Tables

Allow access to every table and column in the database:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["*"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can access all tables and columns.

---

#### Example 2: Grant Access to Specific Table

Allow access to all columns in the `phones` table:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.*"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can access only the `phones` table (all columns). Other tables are denied.

---

#### Example 3: Grant Access to Specific Column

Allow access to only the `name` column in the `phones` table:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.name"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can see only `phones.name`. Other columns in `phones` and all other tables are denied.

---

#### Example 4: Multiple Statements in One Policy

Allow access to multiple tables and columns in a single policy:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands.*"],
      "kind": "object"
    },
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.name", "phones.price"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can access:
- All columns of the `brands` table
- Only `name` and `price` columns of the `phones` table

---

#### Example 5: Allow All + Deny Specific Table

Allow access to everything, then block the `phones` table:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["*"],
      "kind": "object"
    },
    {
      "category": "dac",
      "effect": "deny",
      "resource": ["phones.*"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can access all tables **except** `phones`.  
**Why**: `DENY phones.*` (specificity 2) is more specific than `ALLOW *` (specificity 1).

---

#### Example 6: Deny Table + Allow Specific Column

Block the `phones` table:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "deny",
      "resource": ["phones.*"],
      "kind": "object"
    },
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.name"],
      "kind": "object"
    }
  ]
}
```

**Result**: All `phones` columns are denied.  
**Why**: Within a group, `DENY` policies take precedence over `ALLOW` policies.

---

#### Example 7: Multiple Policies from Different Groups

**Group A Policy** (`policy-a.json`):

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["phones.*"],
      "kind": "object"
    }
  ]
}
```

**Group B Policy** (`policy-b.json`):

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "deny",
      "resource": ["phones.*"],
      "kind": "object"
    }
  ]
}
```

**Result**: User can access the `phones` table.  
**Why**: Both statements have the same specificity. Intugle uses union semantics — an allow at the same level as a deny means the user gets access.

### Default Behavior

- **No policies exist in the workspace**: User has unrestricted access to all tables and columns.
- **Any policy exists in the workspace (including an empty or document-only policy)**: Zero-trust applies workspace-wide — all tables and columns are denied by default until explicitly granted with an `allow` statement.

---

## 3. Row-Level Security (RLS)

RLS filters rows within tables the user can already access (via OLS). It answers: "Which rows can this user see?"

:::note Graph Tables Exception
Row-Level Security (RLS) rules do not work on graph tables (tables containing nodes and edges). Only table-level OLS restrictions apply to graph tables.
:::

### RLS Examples

#### Example 1: Single Condition Filter

Allow access to rows where `brand_name = 'Samsung'`:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "brand_name",
          "value": "Samsung",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Result**: User can only see rows where `brand_name = 'Samsung'`.

---

#### Example 2: Multiple Conditions (AND)

Allow access to rows where `brand_name = 'Samsung'` AND `country = 'US'`:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "brand_name",
          "value": "Samsung",
          "option": "equals"
        },
        {
          "id": "country",
          "value": "US",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Result**: User can see rows matching **both** conditions:
```sql
WHERE brand_name = 'Samsung' AND country = 'US'
```

---

#### Example 3: Multiple Statements (OR)

Allow access to multiple sets of rows by using multiple statements:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "brand_name",
          "value": "Samsung",
          "option": "equals"
        },
        {
          "id": "country",
          "value": "US",
          "option": "equals"
        }
      ]
    },
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "brand_name",
          "value": "Verizon",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Result**: User can see rows matching **either** statement:
```sql
WHERE (brand_name = 'Samsung' AND country = 'US')
   OR (brand_name = 'Verizon')
```

This allows access to:
- Samsung brands in the US
- Verizon brands (any country)

---

#### Example 4: RLS on Multiple Tables

Apply row filters to multiple tables in a single policy:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "country",
          "value": "US",
          "option": "equals"
        }
      ]
    },
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["products"],
      "kind": "row",
      "condition": [
        {
          "id": "category",
          "value": "Electronics",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Result**: 
- On `brands` table: see rows where `country = 'US'`
- On `products` table: see rows where `category = 'Electronics'`

---

#### Example 5: RLS from Multiple Groups

**Group A Policy**:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "brand_name",
          "value": "Samsung",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Group B Policy**:

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "dac",
      "effect": "allow",
      "resource": ["brands"],
      "kind": "row",
      "condition": [
        {
          "id": "country",
          "value": "US",
          "option": "equals"
        }
      ]
    }
  ]
}
```

**Result**: User can see rows matching **either** policy:
```sql
WHERE brand_name = 'Samsung' OR country = 'US'
```

### How Conditions Combine

| Scope | Logic |
|-------|-------|
| **Within one statement** | All conditions combine with **AND** |
| **Across multiple statements** | Statements combine with **OR** |
| **Across multiple groups** | All statements combine with **OR** |

### Default Behavior

- **No RLS policy for a table**: User can see all rows
- **RLS policy exists**: User can only see rows matching the policy conditions

---

## 4. Document Access

Document policies use `"category": "document"` and `"kind": "object"`. Each entry in `resource` is a document ID, such as `local:id-xxxx`. Use `"effect": "allow"` to allow access to that document or `"effect": "deny"` to deny access.

### Allow a Document

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "document",
      "effect": "allow",
      "resource": ["local:id-xxxx"],
      "kind": "object"
    }
  ]
}
```

**Result**: The statement allows access to the document with ID `local:id-xxxx`.

### Deny a Document

```json
{
  "version": "0.1.0",
  "statements": [
    {
      "category": "document",
      "effect": "deny",
      "resource": ["local:id-xxxx"],
      "kind": "object"
    }
  ]
}
```

**Result**: The statement denies access to the document with ID `local:id-xxxx`. Replace this example ID with the ID of the document you want to control.

### Default Behavior

- **No policies exist in the workspace**: User has unrestricted access to documents.
- **Any policy exists in the workspace (including an empty or table-only policy)**: Zero-trust applies workspace-wide — all documents are denied by default until explicitly granted with an `allow` statement.

---

## 5. How Policies Combine

### Direct vs. Group Policies

- Direct policies: Assigned specifically to the user
- Group policies: Inherited from all groups the user belongs to

Intugle treats both sources equally. Neither has automatic precedence over the other.

### Aggregation Rules

1. **Collect all statements** from direct policies + all group policies
2. **Apply OLS rules** for table/column access
3. **Apply RLS rules** for row filtering

Document statements target document IDs rather than table/column patterns or row filters.

### Group Membership = Union Access

When a user belongs to multiple groups, access is **additive**:

- Group A grants access to Table A
- Group B grants access to Table B
- User gets access to Table A **and** Table B

This is called **union semantics** — joining a group should only add access, never remove it.

### Conflict Resolution

| Situation | Resolution |
|-----------|-------------|
| Different specificity levels | More specific wins |
| Same specificity, both from groups | Allow wins (union semantics) |
| Same specificity, direct vs. group | Allow wins (no implicit precedence) |
| Multiple RLS statements | Combined with OR |
| Multiple conditions in one RLS statement | Combined with AND |

---

## 6. Decision Table

This table shows the expected result for common policy combinations.

| # | Scenario | Result | Reason |
|---|----------|--------|--------|
| 1 | `ALLOW *` + `DENY phones.*` | All tables except phones | `DENY phones.*` more specific than `ALLOW *` |
| 2 | `ALLOW phones.*` + `DENY phones.price` | All phones columns except price | `DENY phones.price` more specific than `ALLOW phones.*` |
| 3 | `DENY phones.*` + `ALLOW phones.name` | Only phones.name accessible | `ALLOW phones.name` more specific than `DENY phones.*` |
| 4 | Group A: `ALLOW phones.*` + Group B: `DENY phones.*` | Phones accessible | Same specificity → allow wins (union) |
| 5 | Group A RLS: `brand=Samsung` + Group B RLS: `country=US` | `brand='Samsung' OR country='US'` | RLS uses OR across statements |
| 6 | Direct: `ALLOW *` + Group: `DENY phones.*` | All tables except phones | Specificity wins (source doesn't matter) |
| 7 | Direct: `DENY phones.*` + Group: `ALLOW phones.*` | Phones accessible | Same specificity → allow wins |
| 8 | Direct: `ALLOW phones.*` + Group: `DENY phones.*` | Phones accessible | Same specificity → allow wins |
| 9 | No policies exist in the workspace | All tables, columns, and documents accessible | No policies = unrestricted |
| 10 | Any policy exists in the workspace (even empty) and resource not granted | Tables, columns, and documents denied | Workspace-wide zero-trust → explicit allow required |
| 11 | No RLS policy for an allowed table | All rows visible | No RLS = no row filter |

---

## 7. Design Principles

### Why More Specific Always Wins

Specificity provides predictable behavior: administrators can carve out exceptions. A narrow `allow phones.name` inside a broad `deny phones.*` gives precise control.

### Why Allow Wins at Same Specificity

Group membership should be additive. If Group A grants and Group B denies at the same level, the user shouldn't lose access. Intugle treats multiple groups as a union of permissions.

### Why Direct and Group Policies Are Equal

If a user has both direct and group policies with the same specificity, Intugle doesn't prioritize one source over the other. Use specificity (not source) to create user-specific exceptions.

### Why Intugle Uses Zero-Trust (Default Deny)

When any policy exists in the workspace—even an empty policy—all tables, columns, and documents are denied by default across the workspace. This ensures administrators can't accidentally leave data exposed once they begin enforcing access control.

---

## 8. Quick Reference

| Feature | Behavior |
|---------|----------|
| **Default (no policies in workspace)** | Unrestricted access to all tables, columns, and documents |
| **Default (any policy exists, even empty)** | Workspace-wide zero-trust — all tables, columns, and documents denied unless explicitly allowed |
| **OLS conflict** | More specific pattern wins |
| **OLS tiebreaker** | Allow wins at same specificity |
| **RLS combination** | OR across statements, AND within conditions |
| **RLS default** | All rows visible on allowed tables if no RLS policy applies |
| **Group aggregation** | Additive (union) |
| **Direct vs. group** | Treated equally |
| **Document access** | `category: "document"`, `kind: "object"`, resource = document ID (for example, `local:id-xxxx`) |
| **Graph tables** | Table-level OLS only (column-level and RLS rules do not work). You can run queries directly on a graph table using `db.schema.<table_name>` |

