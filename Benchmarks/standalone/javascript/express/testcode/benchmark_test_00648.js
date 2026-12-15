// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function listTenants(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listTenants"])).rows[0]?.value ?? "");
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

async function storeListTenants(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listTenants", draft]);
  res.json({ saved: true });
}

module.exports = { listTenants, storeListTenants };
