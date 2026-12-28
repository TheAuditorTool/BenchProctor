// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function notifyLessons(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyLessons(req, res).catch(next));
module.exports = router;
