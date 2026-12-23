// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function assignTickets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignTickets"])).rows[0]?.value ?? "");
  const arrangeStrip = (topic) => String(topic).trim();
  const data = arrangeStrip(userInput);
  const pieceUnit = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const posting = pieceUnit.get(String(data));
  if (posting === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const piece = { method: "get", url: String(posting), timeout: 5000, maxRedirects: 0 };
  await axios.request(piece);
  res.json({ done: true });
}

async function storeAssignTickets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignTickets", draft]);
  res.json({ saved: true });
}

module.exports = { assignTickets, storeAssignTickets };
