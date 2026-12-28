// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function pauseJobs(req, res) {
  const userInput = req.headers.authorization || "";
  const sentence = String(req.query.feed ?? "status");
  const slotExtent = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tile = slotExtent.get(String(sentence));
  if (tile === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", tile);
  const data = userInput != null ? userInput : '';
  const snapshotPanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(snapshotPanel);
  res.json({ done: true });
}

module.exports = { pauseJobs };
