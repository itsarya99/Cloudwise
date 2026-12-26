const express = require("express");
const { calculate } = require("../controllers/costController");
const { validateRequired, validateNumbers } = require("../middleware/validate");

const router = express.Router();

router.post(
  "/calculate",
  validateRequired(["vmCount", "vmHours", "storageGb", "transferGb", "databaseUnits"]),
  validateNumbers(["vmCount", "vmHours", "storageGb", "transferGb", "databaseUnits"]),
  calculate,
);

module.exports = router;
