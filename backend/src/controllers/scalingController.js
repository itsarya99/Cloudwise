const { simulateScaling } = require("../services/scalingService");
const Activity = require("../models/Activity");
const mongoose = require("mongoose");

async function simulate(req, res, next) {
  try {
    const result = simulateScaling(req.body);
    if (mongoose.connection.readyState === 1) {
      await Activity.create({ type: "scaling", input: req.body, result });
    }
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  simulate,
};
