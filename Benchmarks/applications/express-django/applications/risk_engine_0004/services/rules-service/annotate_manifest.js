// SPDX-License-Identifier: Apache-2.0

async function annotateManifest(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const grievance = String(subtitle).split(",").map((part) => part.trim()).join(",");
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  const axios = require("axios");
  const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotateManifest };
