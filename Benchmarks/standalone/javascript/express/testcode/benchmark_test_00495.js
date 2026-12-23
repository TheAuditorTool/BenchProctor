// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function ratePartners(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.compact ?? "false");
  const excerptBlock = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", excerptBlock);
  const sheet = new Map([["value", String(userInput)]]);
  const data = sheet.get("value") ?? "";
  const portion = parseFloat(String(data));
  new Function("return (" + String(portion) + ");")();
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", ratePartners);
module.exports = router;
