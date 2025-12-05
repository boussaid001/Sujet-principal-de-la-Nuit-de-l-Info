import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CourseDocument = Course & Document;

@Schema({ timestamps: true })
export class Course {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    instructor: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true, enum: ['beginner', 'intermediate', 'advanced'] })
    level: string;

    @Prop({ required: true })
    duration: string;

    @Prop({ default: 0 })
    students: number;

    @Prop({ default: 0, min: 0, max: 5 })
    rating: number;

    @Prop()
    image?: string;

    @Prop({ required: true })
    category: string;

    @Prop({ default: 0 })
    price: number;

    @Prop({ default: true })
    isActive: boolean;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
