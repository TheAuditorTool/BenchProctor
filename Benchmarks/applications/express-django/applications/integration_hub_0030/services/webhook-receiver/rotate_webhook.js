// SPDX-License-Identifier: Apache-2.0

async function rotateWebhook(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const axios = require("axios");
  const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rotateWebhook };
