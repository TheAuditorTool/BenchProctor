// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function detailLeases(req, res) {
  const userInput = req.headers.authorization || "";
  const clause = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const slotLot = clause.get(String(userInput));
  if (slotLot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const posting = dgram.createSocket("udp4");
  posting.send("ping", 514, new URL(String(slotLot)).hostname, () => posting.close());
  res.json({ done: true });
}

module.exports = { detailLeases };
