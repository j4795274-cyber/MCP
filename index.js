import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

// Cria o servidor MCP
const server = new McpServer({
  name: 'github-mcp-server',
  version: '1.0.0',
});

// Registra uma ferramenta de exemplo para listar issues
server.tool(
  'list-issues',
  'Lista issues de um repositório',
  { owner: { type: 'string' }, repo: { type: 'string' } },
  async ({ owner, repo }) => {
    return {
      content: [
        {
          type: 'text',
          text: `Simulando busca de issues para ${owner}/${repo}. Conecte à API real para dados dinâmicos.`,
        },
      ],
    };
  }
);

// Inicia o transporte via STDIO
const transport = new StdioServerTransport();
await server.connect(transport);
