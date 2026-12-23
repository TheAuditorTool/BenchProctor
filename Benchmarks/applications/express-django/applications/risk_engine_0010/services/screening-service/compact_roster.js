// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function compactRoster(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(passage);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const verdict = collected.join('');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { compactRoster };
