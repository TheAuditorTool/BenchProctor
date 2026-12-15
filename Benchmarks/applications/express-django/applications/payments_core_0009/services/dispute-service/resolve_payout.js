// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function resolvePayout(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger = parts.join(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(ledger));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ done: true });
}

module.exports = { resolvePayout };
