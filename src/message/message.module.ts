import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageController } from './message.controller';
import { LlmModule } from 'src/llm/llm.module';

@Module({
    imports: [LlmModule],
    providers: [MessageService],
    controllers: [MessageController]
})
export class MessageModule { }
