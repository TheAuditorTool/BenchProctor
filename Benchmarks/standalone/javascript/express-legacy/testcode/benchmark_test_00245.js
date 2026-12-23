// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

async function submitWarehouses(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitWarehouses"])).rows[0]?.value ?? "");
  const phrase = [];
  for (const summaryLine of String(userInput).split(',')) { if (summaryLine !== '') { phrase.push(summaryLine); } }
  const data = phrase.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

async function storeSubmitWarehouses(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitWarehouses", draft]);
  res.json({ saved: true });
}

module.exports = { submitWarehouses, storeSubmitWarehouses };
