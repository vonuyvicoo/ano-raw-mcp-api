import { McpModule } from "@nestjs-mcp/server";
import { Module } from "@nestjs/common";
import { StatusResolver } from "./status.resolver";

@Module({
    imports: [McpModule.forFeature()],
    providers: [StatusResolver]
})
export class StatusModule { }