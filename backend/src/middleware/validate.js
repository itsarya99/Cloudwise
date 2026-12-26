function validateRequired(fields) {
  return (req, res, next) => {
    const missing = fields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === "";
    });

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(", ")}`,
      });
    }

    return next();
  };
}

function validateNumbers(fields) {
  return (req, res, next) => {
    const invalid = fields.filter((field) => {
      const value = Number(req.body[field]);
      return !Number.isFinite(value) || value < 0;
    });

    if (invalid.length > 0) {
      return res.status(400).json({
        success: false,
        message: `These fields must be non-negative numbers: ${invalid.join(", ")}`,
      });
    }

    return next();
  };
}

module.exports = {
  validateRequired,
  validateNumbers,
};
