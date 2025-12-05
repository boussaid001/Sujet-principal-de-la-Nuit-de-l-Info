const { MongoClient } = require('mongodb');
require('dotenv').config();

async function dropIndex() {
    const client = new MongoClient(process.env.MONGODB_URI);

    try {
        await client.connect();
        console.log('✅ Connected to MongoDB');

        const db = client.db();
        const collection = db.collection('users');

        // Try to drop the username_1 index
        try {
            await collection.dropIndex('username_1');
            console.log('✅ Successfully dropped username_1 index');
        } catch (error) {
            if (error.code === 27) {
                console.log('ℹ️  Index username_1 does not exist');
            } else {
                console.error('❌ Error dropping index:', error.message);
            }
        }

        // List all indexes
        const indexes = await collection.indexes();
        console.log('\n📋 Current indexes:');
        indexes.forEach(idx => console.log(`  - ${idx.name}:`, JSON.stringify(idx.key)));

    } finally {
        await client.close();
        console.log('\n✅ Connection closed');
    }
}

dropIndex().catch(console.error);
