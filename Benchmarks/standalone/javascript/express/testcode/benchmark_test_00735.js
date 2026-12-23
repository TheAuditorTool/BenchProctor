// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function estimateFleets(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
  const captionGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(captionGroup));
  res.json({ done: true });
}

const router = express.Router();
router.post("/estimate", estimateFleets);
module.exports = router;
