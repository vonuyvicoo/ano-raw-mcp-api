import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { Resolver, Tool } from "@nestjs-mcp/server";

@Resolver('status')
export class StatusResolver {
    @Tool({ name: 'health_check' })
    healthCheck(): CallToolResult {
        return {
            content: [
                {
                    type: 'text',
                    text: 'OK'
                }
            ]
        }
    }
}