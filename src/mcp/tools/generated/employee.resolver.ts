import { Resolver, SessionManager, Tool } from "@nestjs-mcp/server";
import { Prisma } from "../../../../prisma/generated/prisma/client";
import { EmployeeService } from "src/generated/employee.service";
import { z } from "@nestjs-mcp/server/node_modules/zod";

@Resolver('employee')
export class EmployeeResolver {
    constructor(private readonly sessionManager: SessionManager, private employeeService: EmployeeService) {
    }

    @Tool(
        {
            name: 'get_employee',
            description: "Gets employee record by ID",
            paramsSchema: {
                employee_id: z.string()
            }
        }
    )
    async getEmployee(payload: Prisma.EmployeeWhereUniqueInput) {
        const employee = await this.employeeService.employee(payload);
        return {
            content: [{
                type: "text",
                text: JSON.stringify(employee)
            }]
        };
    }

    @Tool(
        {
            name: 'get_all_employees',
            description: "Get all employees",
            paramsSchema: {
                page: z.number().optional(),
                per_page: z.number().optional()
            }
        }
    )
    async getEmployees(params: {
        page?: number,
        per_page?: number,
    }) {
        /** Apply we still need to define controller->service mapping, we need to expose a params builder based on config */
        const per_page = params.per_page || 10;
        const page = params.page || 1;

        const buildParams = {
            skip: (page - 1) * per_page,
            take: per_page
        }
        const employees = await this.employeeService.employees(buildParams);
        return {
            content: [{
                type: "text",
                text: JSON.stringify(employees)
            }]
        };
    }
}