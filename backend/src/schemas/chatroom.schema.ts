import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ChatRoomDocument = ChatRoom & Document;

@Schema({ timestamps: true })
export class ChatRoom {
    @Prop({ required: true, unique: true })
    code: string;

    @Prop({ required: true })
    creatorId: string;

    @Prop({ required: true })
    creatorName: string;

    @Prop({ default: [] })
    participants: string[];

    @Prop({ default: true })
    isActive: boolean;
}

export const ChatRoomSchema = SchemaFactory.createForClass(ChatRoom);
