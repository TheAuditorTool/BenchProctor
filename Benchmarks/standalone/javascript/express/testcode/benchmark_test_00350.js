// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function pinPositions(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinPositions"])).rows[0]?.value ?? "");
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  res.json({ done: true });
}

async function storePinPositions(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinPositions", draft]);
  res.json({ saved: true });
}

module.exports = { pinPositions, storePinPositions };
