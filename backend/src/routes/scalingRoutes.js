const express = require("express");
const { simulate } = require("../controllers/scalingController");
const { validateNumbers } = require("../middleware/validate");

const router = express.Router();

router.post("/simulate", validateNumbers(["minimumInstances", "maximumInstances", "initialInstances", "trafficMultiplier"]), simulate);

module.exports = router;
