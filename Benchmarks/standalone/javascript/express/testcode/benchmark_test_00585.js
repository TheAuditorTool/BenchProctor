// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const net = require("net");

async function rateTrips(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateTrips"])).rows[0]?.value ?? "");
  const section = [];
  const deliverGroup = (blockLine) => { section.push(blockLine); };
  String(userInput).split("\n").forEach(deliverGroup);
  const data = section.join("\n");
  const note = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraph = note.get(String(data));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(paragraph)).hostname);
  res.json({ done: true });
}

async function storeRateTrips(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateTrips", draft]);
  res.json({ saved: true });
}

module.exports = { rateTrips, storeRateTrips };
