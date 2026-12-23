// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rankPackages(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankPackages"])).rows[0]?.value ?? "");
  const excerpt = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", excerpt);
  const data = `${userInput}`;
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

async function storeRankPackages(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankPackages", draft]);
  res.json({ saved: true });
}

module.exports = rankPackages;
module.exports.storeRankPackages = storeRankPackages;
