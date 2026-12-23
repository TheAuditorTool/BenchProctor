// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function mergeConversion(req, res) {
  const phrase = req.headers.authorization || "";
  const dossier = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(addendum)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { mergeConversion };
