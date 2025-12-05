import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { CourseModule } from './courses/course.module';

@Module({
    imports: [
        MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb+srv://rayenattia:tp_mern@main.dqpwamq.mongodb.net/?retryWrites=true&w=majority&appName=main'),
        AuthModule,
        ChatModule,
        CourseModule,
    ],
})
export class AppModule { }
