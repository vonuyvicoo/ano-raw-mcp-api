import { Body, Controller, Post, Sse } from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { Observable } from 'rxjs';

@Controller('chat')
export class MessageController {
    constructor(private messageService: MessageService) { }

    @Post()
    @Sse()
    invoke(@Body() createMessageDto: CreateMessageDto): Observable<MessageEvent> {
        return new Observable<MessageEvent>((subscriber) => {
            this.messageService.invoke(createMessageDto.message, subscriber).then((_) => {
                console.log("Stream is completed.");
                subscriber.complete();
            });
        });
    }
}
