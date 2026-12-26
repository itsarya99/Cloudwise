const express = require("express");
const cors = require("cors");
const healthRoutes = require("./routes/healthRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const costRoutes = require("./routes/costRoutes");
const scalingRoutes = require("./routes/scalingRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/cost", costRoutes);
app.use("/api/scaling", scalingRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

app.use(errorHandler);

module.exports = app;
