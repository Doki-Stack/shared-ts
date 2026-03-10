export interface McpTool {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
}

export interface McpToolResult {
  tool: string;
  success: boolean;
  output?: string;
  error?: string;
}

export interface McpServer {
  id: string;
  name: string;
  tools: McpTool[];
}
