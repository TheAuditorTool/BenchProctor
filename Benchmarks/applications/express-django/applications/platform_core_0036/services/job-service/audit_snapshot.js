// SPDX-License-Identifier: Apache-2.0

async function auditSnapshot(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const handshake = String(blurb).split(/[ \t]+/).join(" ");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { auditSnapshot };
