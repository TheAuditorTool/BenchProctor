// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function closePrescriptions(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const sentence = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sentence);
  const userInput = sentence.value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = `${userInput}`;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { closePrescriptions };
