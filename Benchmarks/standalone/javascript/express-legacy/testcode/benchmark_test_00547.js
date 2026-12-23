// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");

async function trackKits(req, res) {
  const userInput = req.body.field || "";
  const data = nodeUtil.format("%s", userInput);
  const row = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const elementTile = row.get(String(data));
  if (elementTile === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(elementTile)).hostname);
  res.json({ done: true });
}

module.exports = { trackKits };
