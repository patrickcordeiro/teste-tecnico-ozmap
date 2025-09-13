import app from './app';
import mongoose from 'mongoose';
import { logger } from './config/logger';

const serverPort = process.env.SERVER_PORT || 3333;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  logger.error('MONGO_URI environment variable is not defined');
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    logger.info('✅ Connected to MongoDB', {
      uri: MONGO_URI.replace(/\/\/.*@/, '//***@'), // Hide credentials in logs
    });
  })
  .catch(err => {
    logger.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed');
    process.exit(0);
  } catch (err) {
    logger.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully');
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed');
    process.exit(0);
  } catch (err) {
    logger.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
});

app.listen(serverPort, () => {
  logger.info(`🚀 Server started and listening on port ${serverPort}`, {
    port: serverPort,
    environment: process.env.NODE_ENV || 'development',
    apiDocs: `http://localhost:${serverPort}/api-docs`,
  });
});
