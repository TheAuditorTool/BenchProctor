// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const joi = require("joi");

async function resumePromotions(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((content) => fs.readFileSync(path.join("/etc/app/tls/certs", content))) });
  res.json({ done: true });
}

module.exports = { resumePromotions };
