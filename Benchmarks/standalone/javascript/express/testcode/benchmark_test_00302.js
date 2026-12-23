// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function reconcileTours(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileTours"])).rows[0]?.value ?? "");
  const tidyColumn = (topic) => String(topic).trim();
  const data = tidyColumn(userInput);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

async function storeReconcileTours(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileTours", draft]);
  res.json({ saved: true });
}

module.exports = { reconcileTours, storeReconcileTours };
