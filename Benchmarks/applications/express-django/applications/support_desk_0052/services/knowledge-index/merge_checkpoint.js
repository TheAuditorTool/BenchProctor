// SPDX-License-Identifier: Apache-2.0

async function mergeCheckpoint(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const parts = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  const axios = require("axios");
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { mergeCheckpoint };
