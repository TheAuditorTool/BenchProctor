// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");

async function finalizeSubscriptions(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const subject = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = subject.value;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { finalizeSubscriptions };
