// SPDX-License-Identifier: Apache-2.0

async function annotateConfig(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const rendition = [String(tagline), ""].filter((item) => item.length > 0)[0] ?? "";
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  const axios = require("axios");
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotateConfig };
