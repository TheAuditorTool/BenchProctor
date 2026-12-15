// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function createTerms(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { createTerms };
