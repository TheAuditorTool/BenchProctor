// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function suspendDonations(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
  const cell = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = cell.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

module.exports = suspendDonations;
