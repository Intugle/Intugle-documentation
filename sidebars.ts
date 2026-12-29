import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: true,
      collapsible: true,
      items: ['intro', 'tutorial'],
    },
    {
      type: 'category',
      label: 'Workspace',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'workspace/workspace',
          label: 'Overview',
        },
        {
          type: 'category',
          label: 'Access & Governance',
          collapsed: true,
          collapsible: true,
          link: {
            type: 'doc',
            id: 'workspace/access-governance',
          },
          items: [
            {
              type: 'doc',
              id: 'profile/authorization',
              label: 'Authorization & Policy Evaluation',
            },
          ],
        },
        {
          type: 'category',
          label: 'Compute Engines',
          collapsed: true,
          link: {
            type: 'generated-index',
            description: 'Configure the shared compute engine used by a workspace.',
          },
          items: [
            'profile/compute-engines/databricks',
            'profile/compute-engines/emr-serverless',
            'profile/compute-engines/edit-workspace-compute',
          ],
        },
        {
          type: 'doc',
          id: 'workspace/sandbox-storage',
          label: 'Artifact Storage',
        },
        {
          type: 'category',
          label: 'Workspace Lifecycle',
          collapsed: true,
          link: {
            type: 'generated-index',
            description: 'Import, export, promotion, and rollback guidance for workspaces.',
          },
          items: [
            {
              type: 'doc',
              id: 'profile/workspace-lifecycle/import-export',
              label: 'Workspace Import/Export',
            },
            {
              type: 'doc',
              id: 'profile/workspace-lifecycle/change-management',
              label: 'Change Management',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Home',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'homepage/homepage',
          label: 'Overview',
        },
      ],
    },
    {
      type: 'category',
      label: 'Data Connections',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'connections/connections',
          label: 'Overview',
        },
        {
          type: 'category',
          label: 'Source Setup Guides',
          collapsed: true,
          link: {
            type: 'generated-index',
            description: 'Credential and access requirements for individual data sources.',
          },
          items: [
            'connections/sources/azureblob',
            'connections/sources/adls',
            'connections/sources/bigquery',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'New Session',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'new-session/new-session',
          label: 'Overview',
        },
        'new-session/chat-controls',
        'new-session/deploy-chatapp',
        'new-session/context-graph',
        'new-session/artifacts-feedback',
      ],
    },
    {
      type: 'category',
      label: 'Sessions',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'sessions',
          label: 'Overview',
        },
      ],
    },
    {
      type: 'category',
      label: 'Context Flow',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'context-flow/context-flow',
          label: 'Overview',
        },
        {
          type: 'doc',
          id: 'context-flow/embeddings',
          label: 'Embedding Models',
        },
      ],
    },
    {
      type: 'category',
      label: 'Profile',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'profile/profile',
          label: 'Overview',
        },
      ],
    },
    {
      type: 'category',
      label: 'Developer & APIs',
      collapsed: true,
      collapsible: true,
      items: [
        {
          type: 'doc',
          id: 'developers/index',
          label: 'Overview',
        },
        {
          type: 'doc',
          id: 'homepage/embed-chatapp',
          label: 'Embed a ChatApp',
        },
        {
          type: 'category',
          label: 'MCP (Model Context Protocol)',
          collapsed: true,
          collapsible: true,
          items: [
            'developers/mcp/overview',
            'developers/mcp/mcp-server',
            'developers/mcp/mcp-connectors',
          ],
        },
        {
          type: 'category',
          label: 'A2A (Agent-to-Agent)',
          collapsed: true,
          collapsible: true,
          items: [
            'developers/a2a/overview',
            'developers/a2a/getting-started',
            'developers/a2a/api-reference',
          ],
        },
        {
          type: 'category',
          label: 'APIs & Developer Tools',
          collapsed: true,
          items: ['developers/speech-streaming', 'developers/bulk-question-caching'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Operations & Runbooks',
      collapsed: true,
      collapsible: true,
      items: ['operations/index', 'operations/architecture', 'operations/troubleshooting'],
    },
    {
      type: 'category',
      label: 'Intugle Flow',
      collapsed: true,
      collapsible: true,
      link: {
        type: 'doc',
        id: 'intugle-flow/index',
      },
      items: [
        {
          type: 'autogenerated',
          dirName: 'intugle-flow',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release Notes',
      collapsed: true,
      collapsible: true,
      link: {
        type: 'doc',
        id: 'release-notes/index',
      },
      items: [
        {
          type: 'autogenerated',
          dirName: 'release-notes',
        },
      ],
    },
  ],
};

export default sidebars;
