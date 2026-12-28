// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function reconcileStatement(req, res) {
  const wording = req.headers.authorization || "";
  const remittance = String(wording).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dunning = destinations.get(String(remittance));
  if (dunning === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(dunning)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { reconcileStatement };
