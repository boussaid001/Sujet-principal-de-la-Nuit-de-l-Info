import * as dotenv from 'dotenv';
import { connect } from 'mongoose';

dotenv.config();

async function dropUsernameIndex() {
    try {
        await connect(process.env.MONGODB_URI || '');
        console.log('Connected to MongoDB');

        const db = (await import('mongoose')).connection.db;
        const collection = db.collection('users');

        // Drop the username index
        try {
            await collection.dropIndex('username_1');
            console.log('✅ Successfully dropped username_1 index');
        } catch (error: any) {
            if (error.code === 27) {
                console.log('ℹ️  Index username_1 does not exist');
            } else {
                console.error('Error dropping index:', error.message);
            }
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

dropUsernameIndex();
