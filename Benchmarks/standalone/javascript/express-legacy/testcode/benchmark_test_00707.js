// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");
const express = require("express");

async function submitArticles(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitArticles(req, res).catch(next));
module.exports = router;
