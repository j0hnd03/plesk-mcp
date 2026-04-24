const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const axios = require("axios");

const PLESK_URL = process.env.PLESK_URL || "https://webserver.klan1.net:8443/";
const PLESK_API_KEY = process.env.PLESK_API_KEY || "9047309d-8c7b-4e3e-7753-3e7fff4f1f0c";

const pleskClient = axios.create({
  baseURL: PLESK_URL,
  headers: {
    "X-API-Key": PLESK_API_KEY,
    "Accept": "application/json",
  },
  timeout: 10000,
});

// Helper to handle Plesk API errors
async function handlePleskError(error) {
  if (error.response) {
    return `Plesk API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`;
  }
  return `Connection Error: ${error.message}`;
}

const server = new McpServer({
  name: "plesk-mcp",
  version: "1.0.0",
});

// --- Tools ---

/**
 * List all domains on the Plesk server.
 */
server.tool(
  "plesk_list_domains",
  {
    description: "List all domains on the Plesk server",
  },
  async (args) => {
    try {
      const response = await pleskClient.get("/api/v2/domains");
      return {
        content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: await handlePleskError(error) }],
        isError: true,
      };
    }
  }
);

/**
 * Get details for a specific domain.
 */
server.tool(
  "plesk_get_domain_details",
  {
    domain: { type: "string", description: "The domain name (e.g., example.com)" },
  },
  async (args) => {
    try {
      const response = await axios.get(`${PLESK_URL}api/v2/domains/${args.domain}`, {
        headers: { "X-API-Key": PLESK_API_KEY }
      });
      return {
        content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: await handlePleskError(error) },],
      };
    }
  }
);

/**
 * Restart a service.
 */
server.tool(
  "plesk_restart_service",
  {
    service: { type: "string", description: "The service name to restart (e.g., apache, nginx, mysql)" },
  },
  async (args) => {
    try {
      // This is a hypothetical endpoint based on common Plesk REST API patterns
      // Plesk API v2 is typically used for domain and subscription management.
//    const response = await pleskClient.post("/api/v2/services/restart", { service: args.service });
      return {
        content: [{ type: "text", text: `Simulated restart of ${args.service}. (Endpoint not fully verified for v2)` }],
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: await handlePleskError(error) }],
        isError: true,
      };
    }
  }
);

const transport = new StdioServerTransport();
server.connect(transport);
