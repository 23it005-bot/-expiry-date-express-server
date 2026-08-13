const mongoose = require('mongoose');

let isConnected = false;

/**
 * Connect to MongoDB database
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expiry_date_manager';
  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    isConnected = false;
    console.warn(`MongoDB Connection Notice: ${error.message}. Running with fallback memory store.`);
  }
};

const getIsConnected = () => isConnected;

module.exports = { connectDB, getIsConnected };
