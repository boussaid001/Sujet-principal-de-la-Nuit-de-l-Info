import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Model } from 'mongoose';
import { getModelToken } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

async function seed() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const userModel = app.get<Model<User>>(getModelToken(User.name));

    // Create admin user
    const adminEmail = 'admin@admin.admin';
    const existingAdmin = await userModel.findOne({ email: adminEmail });

    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('admin@admin.admin', 10);
        await userModel.create({
            firstName: 'Admin',
            lastName: 'User',
            email: adminEmail,
            password: hashedPassword,
            role: 'admin',
        });
        console.log('✅ Admin user created: admin@admin.admin / admin@admin.admin');
    } else {
        console.log('ℹ️  Admin user already exists');
    }

    await app.close();
    process.exit(0);
}

seed();
