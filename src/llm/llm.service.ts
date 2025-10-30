import { Injectable } from '@nestjs/common';
import { createAgent, ReactAgent } from 'langchain';
import { ChatOpenAI } from "@langchain/openai";
import { MultiServerMCPClient } from '@langchain/mcp-adapters';
import { v4 as uuidv4 } from 'uuid';
import { Subscriber } from 'rxjs';


@Injectable()
export class LlmService {
    private client: MultiServerMCPClient;
    private agent: ReactAgent;
    private model: ChatOpenAI;
    private isInitialized: boolean = false;

    constructor() {
        this.client = new MultiServerMCPClient({
            throwOnLoadError: true,
            prefixToolNameWithServerName: false,
            useStandardContentBlocks: true,

            // Server configuration
            mcpServers: {
                // Sreamable HTTP transport example, with auth headers and automatic SSE fallback disabled (defaults to enabled)
                anoRawMCP: {
                    url: "http://localhost:3000/mcp",
                    automaticSSEFallback: false,
                },
            },
        });

        this.model = new ChatOpenAI({
            model: "gpt-4o",
            temperature: 1,
            streaming: true
        });
    }

    private async initialize() {
        if (!this.isInitialized) {
            const tools = await this.client.getTools();
            this.agent = createAgent({
                model: this.model,
                tools: tools,
            });
            this.isInitialized = true;
        }
    }

    async invoke(message?: string, subscriber?: Subscriber<MessageEvent<any>>) {
        await this.initialize();

        const stream = this.agent.stream({
            messages: [{
                role: "user",
                content: message || "How many employees are there?"
            }],

        }, { streamMode: "messages" }
        );

        for await (const [token, metadata] of await stream) {
            //console.log(`node: ${metadata.langgraph_node}`);
            //console.log(`content: ${JSON.stringify(token.contentBlocks, null, 2)}`);

            if (subscriber) subscriber.next({
                kind: metadata.langgraph_node,
                data: {
                    node: metadata.langgraph_node,
                    content: token.contentBlocks
                },
                type: "json"
            } as any);
        }


    }
}
