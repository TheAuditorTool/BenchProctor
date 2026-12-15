// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function submitBookings(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  new Function("return (" + String(parsedNum) + ");")();
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", submitBookings);
module.exports = router;
