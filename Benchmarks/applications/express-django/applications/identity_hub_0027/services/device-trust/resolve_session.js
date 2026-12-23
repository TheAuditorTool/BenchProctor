// SPDX-License-Identifier: Apache-2.0

async function resolveSession(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const _mod = await import('./shared.mjs');
  const persona = _mod.passthrough(subtitle);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(persona));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resolveSession };
