import { McpModule } from "@nestjs-mcp/server";
import { Module } from "@nestjs/common";
import { EmployeeResolver } from "./employee.resolver";
import { EmployeeService } from "src/generated/employee.service";
import { PrismaModule } from "src/prisma/prisma.module";

@Module({
    imports: [McpModule.forFeature(), PrismaModule],
    providers: [EmployeeService, EmployeeResolver]
})
export class EmployeeModule { }