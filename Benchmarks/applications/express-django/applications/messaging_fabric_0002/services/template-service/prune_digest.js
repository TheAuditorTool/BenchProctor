// SPDX-License-Identifier: Apache-2.0

async function pruneDigest(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const snippet = destinations.get(String(bulletin));
  if (snippet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(snippet), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { pruneDigest };
