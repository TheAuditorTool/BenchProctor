// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function settleSuppliers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleSuppliers"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.redirect(data);
}

async function storeSettleSuppliers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleSuppliers", draft]);
  res.json({ saved: true });
}

module.exports = { settleSuppliers, storeSettleSuppliers };
