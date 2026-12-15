// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function reviewUnits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewUnits"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

async function storeReviewUnits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewUnits", draft]);
  res.json({ saved: true });
}

module.exports = { reviewUnits, storeReviewUnits };
