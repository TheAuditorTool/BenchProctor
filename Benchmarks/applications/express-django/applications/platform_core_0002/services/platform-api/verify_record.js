// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function verifyRecord(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(subject));
  const persona = chunks.join("");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const handshake = destinations.get(String(persona));
  if (handshake === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ done: true });
}

module.exports = { verifyRecord };
