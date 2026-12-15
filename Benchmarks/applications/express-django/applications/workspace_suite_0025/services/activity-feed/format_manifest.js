// SPDX-License-Identifier: Apache-2.0

async function formatManifest(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const summary = await new Promise((resolve) => setImmediate(resolve, excerpt));
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const quotation = destinations.get(String(summary));
  if (quotation === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(quotation), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { formatManifest };
