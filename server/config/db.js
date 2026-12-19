const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();

let mongoServer;

const connectDB = async () => {
  try {
    // Check if we should use in-memory MongoDB
    const shouldUseInMemory = !process.env.MONGO_URI || process.env.NODE_ENV !== 'production';

    if (shouldUseInMemory) {
      console.log('Starting in-memory MongoDB...');
      mongoServer = await MongoMemoryServer.create({
        instance: {
          port: 27018, // Use different port to avoid conflicts
        },
        storageEngine: 'wiredTiger'
      });
      const mongoUri = mongoServer.getUri();
      console.log('In-memory MongoDB URI:', mongoUri);

      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 45000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } else {
      const conn = await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 45000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    }
  } catch (error) {
    console.error('Database connection error:', error.message);
    console.log('Continuing without database...');
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  if (mongoServer) {
    await mongoServer.stop();
  }
  process.exit(0);
});

module.exports = connectDB;