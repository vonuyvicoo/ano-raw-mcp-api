import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Employee } from '../../prisma/generated/prisma/client';

@Injectable()
export class EmployeeService {
    constructor(private prisma: PrismaService) { }

    async employee(payload: Prisma.EmployeeWhereUniqueInput): Promise<Employee | null> {
        return await this.prisma.employee.findUnique({
            where: payload
        });
    }

    async employees(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.EmployeeWhereUniqueInput;
        where?: Prisma.EmployeeWhereInput;
        orderBy?: Prisma.EmployeeOrderByWithRelationInput;
    }): Promise<Employee[]> {
        const { skip, take, cursor, where, orderBy } = params;
        return await this.prisma.employee.findMany({
            skip, take, cursor, where, orderBy
        })
    }

    /**
     * We won't implement C_UD methods as this is for representation of iTanong project only.
     */
}
