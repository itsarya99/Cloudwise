require("dotenv").config();

const app = require("./app");
const connectToDatabase = require("./config/database");

const port = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectToDatabase();
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }

  app.listen(port, () => {
    console.log(`CloudWise backend is running on http://localhost:${port}`);
  });
}

startServer();
