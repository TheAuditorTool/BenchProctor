// SPDX-License-Identifier: Apache-2.0

async function mergeMacro(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const inquiry = String(tagline).split(",").map((part) => part.trim()).join(",");
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  const axios = require("axios");
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { mergeMacro };
