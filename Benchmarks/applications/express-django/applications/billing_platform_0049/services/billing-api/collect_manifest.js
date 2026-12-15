// SPDX-License-Identifier: Apache-2.0

async function collectManifest(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(citation));
  const axios = require("axios");
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { collectManifest };
