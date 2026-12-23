// SPDX-License-Identifier: Apache-2.0

async function resumeCarts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(req.query.topic ?? "start");
  const quotePart = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(page));
  res.set("X-Topic", quotePart);
  const row = String(userInput).split(',').filter((fragment) => fragment.length > 0);
  const data = row.join(' ');
  const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(note), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resumeCarts };
