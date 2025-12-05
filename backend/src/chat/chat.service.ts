import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChatRoom, ChatRoomDocument } from '../schemas/chatroom.schema';
import { Message, MessageDocument } from '../schemas/message.schema';
import { CreateChatRoomDto, JoinChatRoomDto, SendMessageDto } from '../dto/chat.dto';

@Injectable()
export class ChatService {
    constructor(
        @InjectModel(ChatRoom.name) private chatRoomModel: Model<ChatRoomDocument>,
        @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
    ) { }

    async createChatRoom(createChatRoomDto: CreateChatRoomDto, userId: string) {
        // Generate unique 4-digit code
        const code = Math.floor(1000 + Math.random() * 9000).toString();

        const chatRoom = new this.chatRoomModel({
            code,
            creatorId: userId,
            creatorName: createChatRoomDto.creatorName,
            participants: [userId],
        });

        await chatRoom.save();

        return {
            code: chatRoom.code,
            creatorName: chatRoom.creatorName,
            message: 'Chat room created successfully',
        };
    }

    async joinChatRoom(joinChatRoomDto: JoinChatRoomDto, userId: string) {
        const chatRoom = await this.chatRoomModel.findOne({ code: joinChatRoomDto.code });

        if (!chatRoom) {
            throw new NotFoundException('Chat room not found');
        }

        // Add user to participants if not already there
        if (!chatRoom.participants.includes(userId)) {
            chatRoom.participants.push(userId);
            await chatRoom.save();
        }

        // Get recent messages
        const messages = await this.messageModel
            .find({ roomCode: joinChatRoomDto.code })
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();

        return {
            code: chatRoom.code,
            messages: messages.reverse(),
        };
    }

    async sendMessage(sendMessageDto: SendMessageDto, userId: string) {
        const chatRoom = await this.chatRoomModel.findOne({ code: sendMessageDto.roomCode });

        if (!chatRoom) {
            throw new NotFoundException('Chat room not found');
        }

        const message = new this.messageModel({
            roomCode: sendMessageDto.roomCode,
            userId,
            userName: sendMessageDto.userName,
            content: sendMessageDto.content,
        });

        await message.save();

        return message;
    }

    async getMessages(roomCode: string) {
        const messages = await this.messageModel
            .find({ roomCode })
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();

        return messages.reverse();
    }
}
