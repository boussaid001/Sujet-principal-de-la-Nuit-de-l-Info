import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateChatRoomDto, JoinChatRoomDto, SendMessageDto } from '../dto/chat.dto';

@Controller('chat')
export class ChatController {
    constructor(private chatService: ChatService) { }

    @Post('create')
    async createChatRoom(@Body() createChatRoomDto: CreateChatRoomDto, @Request() req) {
        // For now, use a mock user ID. In production, get from JWT token
        const userId = req.body.userId || 'user_' + Date.now();
        return this.chatService.createChatRoom(createChatRoomDto, userId);
    }

    @Post('join')
    async joinChatRoom(@Body() joinChatRoomDto: JoinChatRoomDto, @Request() req) {
        const userId = req.body.userId || 'user_' + Date.now();
        return this.chatService.joinChatRoom(joinChatRoomDto, userId);
    }

    @Post('message')
    async sendMessage(@Body() sendMessageDto: SendMessageDto, @Request() req) {
        const userId = req.body.userId || 'user_' + Date.now();
        return this.chatService.sendMessage(sendMessageDto, userId);
    }

    @Get('messages/:roomCode')
    async getMessages(@Param('roomCode') roomCode: string) {
        return this.chatService.getMessages(roomCode);
    }
}
