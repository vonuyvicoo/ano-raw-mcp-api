import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, TimeLog } from '../../prisma/generated/prisma/client';

@Injectable()
export class TimeLogService {
    constructor(private prisma: PrismaService) { }

    async TimeLog(payload: Prisma.TimeLogWhereUniqueInput): Promise<TimeLog | null> {
        return await this.prisma.timeLog.findUnique({
            where: payload
        });
    }

    async TimeLogs(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.TimeLogWhereUniqueInput;
        where?: Prisma.TimeLogWhereInput;
        orderBy?: Prisma.TimeLogOrderByWithRelationInput;
    }): Promise<TimeLog[]> {
        const { skip, take, cursor, where, orderBy } = params;
        return await this.prisma.timeLog.findMany({
            skip, take, cursor, where, orderBy
        })
    }

    /**
     * We won't implement C_UD methods as this is for representation of iTanong project only.
     */
}
