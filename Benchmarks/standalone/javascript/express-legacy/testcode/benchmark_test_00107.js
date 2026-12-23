// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

async function assignDevices(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignDevices"])).rows[0]?.value ?? "");
  const row = [];
  for (const fragmentLine of String(userInput).split(',')) { if (fragmentLine !== '') { row.push(fragmentLine); } }
  const data = row.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

async function storeAssignDevices(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignDevices", draft]);
  res.json({ saved: true });
}

module.exports = { assignDevices, storeAssignDevices };
