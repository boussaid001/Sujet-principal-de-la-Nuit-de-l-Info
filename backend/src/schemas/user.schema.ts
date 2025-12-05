import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true })
    firstName: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop()
    gender?: string;

    @Prop()
    telephone?: string;

    @Prop()
    schoolEstablishment?: string;

    @Prop({ default: 'user' })
    role: string; // 'user' or 'admin'
}

export const UserSchema = SchemaFactory.createForClass(User);
