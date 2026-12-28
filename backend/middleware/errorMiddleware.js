const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Invalid data",
      errors: Object.values(err.errors).map((item) => item.message),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid resource ID",
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate value already exists",
    });
  }

  res.status(err.statusCode || 500).json({
    message: err.statusCode ? err.message : "Internal server error",
  });
};

module.exports = errorHandler;
