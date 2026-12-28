// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function reconcileTeams(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const paragraph = String(userInput);
  let data;
  switch (paragraph.startsWith('{') ? 'json' : 'text') {
    case 'json': data = paragraph.normalize('NFC'); break;
    default: data = paragraph; break;
  }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { reconcileTeams };
