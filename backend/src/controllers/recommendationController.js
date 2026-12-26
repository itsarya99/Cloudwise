const {
  recommendServiceModel,
  recommendDeploymentModel,
} = require("../services/recommendationService");
const Activity = require("../models/Activity");

async function saveActivity(type, input, result) {
  if (require("mongoose").connection.readyState === 1) {
    await Activity.create({ type, input, result });
  }
}

async function serviceModel(req, res, next) {
  try {
    const result = recommendServiceModel(req.body);
    await saveActivity("service-model", req.body, result);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

async function deploymentModel(req, res, next) {
  try {
    const result = recommendDeploymentModel(req.body);
    await saveActivity("deployment-model", req.body, result);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  serviceModel,
  deploymentModel,
};
