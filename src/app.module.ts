import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LlmModule } from './llm/llm.module';
import { MCPModule } from './mcp/mcp.module'
import { ConfigModule } from '@nestjs/config';
import { McpModule } from '@nestjs-mcp/server';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { MessageModule } from './message/message.module';


@Module({
    imports: [ConfigModule.forRoot({
        isGlobal: true
    }), LlmModule, McpModule.forRoot({
        name: "ano-raw-ph-mcp",
        version: '1.0.0'
    }), MCPModule, PrismaModule, MessageModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
