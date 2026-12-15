// SPDX-License-Identifier: Apache-2.0

async function normalizeRoster(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const _input = String(citation);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const preface = destinations.get(String(persona));
  if (preface === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(preface), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { normalizeRoster };
