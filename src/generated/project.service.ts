import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Project } from '../../prisma/generated/prisma/client';

@Injectable()
export class ProjectService {
    constructor(private prisma: PrismaService) { }

    async Project(payload: Prisma.ProjectWhereUniqueInput): Promise<Project | null> {
        return await this.prisma.project.findUnique({
            where: payload
        });
    }

    async Projects(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.ProjectWhereUniqueInput;
        where?: Prisma.ProjectWhereInput;
        orderBy?: Prisma.ProjectOrderByWithRelationInput;
    }): Promise<Project[]> {
        const { skip, take, cursor, where, orderBy } = params;
        return await this.prisma.project.findMany({
            skip, take, cursor, where, orderBy
        })
    }

    /**
     * We won't implement C_UD methods as this is for representation of iTanong project only.
     */
}
