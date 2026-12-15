// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

async function publishCheckpoint(req, res) {
  const notice = req.params.id || "";
  const backorder = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const restock = destinations.get(String(backorder));
  if (restock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(restock);
  res.json({ done: true });
}

module.exports = { publishCheckpoint };
