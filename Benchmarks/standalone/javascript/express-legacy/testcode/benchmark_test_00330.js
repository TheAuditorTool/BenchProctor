// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function reopenLoans(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenLoans"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

async function storeReopenLoans(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenLoans", draft]);
  res.json({ saved: true });
}

module.exports = { reopenLoans, storeReopenLoans };
