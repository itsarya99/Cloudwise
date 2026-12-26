const { calculateCost, compareConfigurations } = require("../services/costService");
const Activity = require("../models/Activity");
const mongoose = require("mongoose");

async function calculate(req, res, next) {
  try {
    const result = compareConfigurations(req.body);
    if (mongoose.connection.readyState === 1) {
      await Activity.create({ type: "cost", input: req.body, result });
    }
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  calculate,
};
