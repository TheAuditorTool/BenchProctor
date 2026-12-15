// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function showDeliveries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showDeliveries"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

async function storeShowDeliveries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showDeliveries", draft]);
  res.json({ saved: true });
}

module.exports = { showDeliveries, storeShowDeliveries };
