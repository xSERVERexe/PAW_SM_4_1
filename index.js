"use strict";

const express = require("express");
const app = express();

// define endpoint for exercise 1 here
app.get("/math/circle/:r", (req, res) => {
  const radius = Number(req.params.r);

  if (!Number.isFinite(radius) || radius < 0) {
    return res.status(400).json({
      error: "Radius must be a non-negative number",
    });
  }

  const area = Math.PI * radius ** 2;
  const circumference = 2 * Math.PI * radius;

  return res.json({
    area: area.toFixed(2),
    circumference: circumference.toFixed(2),
  });
});

//TODO2
app.get("/math/rectangle/:width/:height", (req, res) => {
  const width = Number(req.params.width);
  const height = Number(req.params.height);

  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return res.status(400).json({
      error: "Width and height must be numbers greater than 0",
    });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  return res.json({
    area,
    perimeter,
  });
});

//TODO3
app.get("/math/power/:base/:exponent", (req, res) => {
  const base = Number(req.params.base);
  const exponent = Number(req.params.exponent);
  const includeRoot = req.query.root === "true";

  if (
    !Number.isFinite(base) ||
    !Number.isFinite(exponent) ||
    (includeRoot && base < 0)
  ) {
    return res.status(400).json({
      error: "Invalid input",
    });
  }

  const result = base ** exponent;

  if (includeRoot) {
    return res.json({
      result,
      root: Math.sqrt(base),
    });
  }

  return res.json({
    result,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
