// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function estimateContracts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateContracts"])).rows[0]?.value ?? "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(userInput));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(processed);
  res.json({ done: true });
}

async function storeEstimateContracts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateContracts", draft]);
  res.json({ saved: true });
}

module.exports = { estimateContracts, storeEstimateContracts };
