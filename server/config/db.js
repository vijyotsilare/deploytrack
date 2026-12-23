const mongoose = require('mongoose');

// Connects to MongoDB using the MONGO_URI from the .env file
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1); // stop the app — no point running without a database
  }
};

module.exports = connectDB;
