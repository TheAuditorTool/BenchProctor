// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function submitCredits(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", submitCredits);
module.exports = router;
