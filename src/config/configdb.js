const mongoose = require('mongoose');

async function connectDB() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/node_fulltask';
  try {
    await mongoose.connect(MONGO_URI, {
      dbName: process.env.MONGO_DB || 'node_fulltask'
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
  }
}

module.exports = connectDB;
