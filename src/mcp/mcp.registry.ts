import { Injectable } from "@nestjs/common";
import { AbstractMCPTool } from "./interfaces/mcp.interface";

@Injectable()
export class McpRegistry {
    private registry: Record<string, AbstractMCPTool<any, any>> = {};

    public registerTool(name: string, tool: AbstractMCPTool<any, any>): void {
        this.registry[name] = tool;
    }

    public getTool(name: string): AbstractMCPTool<any, any> {
        return this.registry[name];
    }

    public getTools(): AbstractMCPTool<any, any>[] {
        return Object.values(this.registry);
    }
}