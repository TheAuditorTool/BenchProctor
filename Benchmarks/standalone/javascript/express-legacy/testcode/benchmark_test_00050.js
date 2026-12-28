// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reconcileClaims(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileClaims"])).rows[0]?.value ?? "");
  const segmentColumn = String(req.query.feed ?? "status");
  const posting = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const tile = posting.get(String(segmentColumn));
  if (tile === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", tile);
  const data = String(userInput).replace(/\u0000/g, "");
  const partUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(partUnit), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

async function storeReconcileClaims(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileClaims", draft]);
  res.json({ saved: true });
}

module.exports = { reconcileClaims, storeReconcileClaims };
