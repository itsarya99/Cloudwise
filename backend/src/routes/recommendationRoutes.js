const express = require("express");
const {
  serviceModel,
  deploymentModel,
} = require("../controllers/recommendationController");
const { validateRequired } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/service-model",
  validateRequired([
    "applicationType",
    "users",
    "budget",
    "expertise",
    "control",
    "maintenance",
    "security",
  ]),
  serviceModel,
);

router.post(
  "/deployment-model",
  validateRequired(["budget", "security", "sensitivity", "scalability", "organization"]),
  deploymentModel,
);

module.exports = router;
