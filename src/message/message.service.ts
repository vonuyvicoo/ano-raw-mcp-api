import { Injectable } from '@nestjs/common';
import { Subscriber } from 'rxjs';
import { LlmService } from 'src/llm/llm.service';

@Injectable()
export class MessageService {
    constructor(private llmService: LlmService) { }

    async invoke(message: string, subscriber: Subscriber<MessageEvent<any>>) {
        const response = await this.llmService.invoke(message, subscriber);
        return response;
    }
}
