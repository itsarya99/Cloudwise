const mongoose = require("mongoose");

async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.warn("MONGODB_URI is not configured. MongoDB is not connected.");
    return false;
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully.");
  return true;
}

module.exports = connectToDatabase;
