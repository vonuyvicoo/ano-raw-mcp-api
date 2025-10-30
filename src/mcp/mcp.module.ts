import { Module } from "@nestjs/common";
import { StatusModule } from "./tools/status/status.module";
import { EmployeeModule } from "./tools/generated/employee.module";

@Module({
    imports: [StatusModule, EmployeeModule],
    providers: []
})
export class MCPModule { }