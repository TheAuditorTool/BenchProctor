// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function mergeContracts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeContracts"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(processed) + "\n");
  res.json({ done: true });
}

async function storeMergeContracts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeContracts", draft]);
  res.json({ saved: true });
}

module.exports = mergeContracts;
module.exports.storeMergeContracts = storeMergeContracts;
