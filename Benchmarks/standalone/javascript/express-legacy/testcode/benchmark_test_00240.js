// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const joi = require("joi");

async function pauseExpenses(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = nodeUtil.format("%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((block) => fs.readFileSync(path.join("/etc/app/tls/certs", block))) }) });
  res.json({ done: true });
}

module.exports = { pauseExpenses };
