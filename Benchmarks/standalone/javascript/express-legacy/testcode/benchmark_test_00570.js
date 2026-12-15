// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");
const joi = require("joi");

async function planContracts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { planContracts };
