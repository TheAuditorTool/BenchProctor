// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function showCarts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showCarts"])).rows[0]?.value ?? "");
  const heading = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", heading);
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

async function storeShowCarts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showCarts", draft]);
  res.json({ saved: true });
}

module.exports = showCarts;
module.exports.storeShowCarts = storeShowCarts;
