// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rateBalances(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateBalances"])).rows[0]?.value ?? "");
  const paragraph = String(req.query.workspace ?? "");
  if (paragraph) {
    const entryLeaf = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const listing = String(paragraph).trim();
    if (!/^[0-9]+$/.test(listing) || Number(listing) >= entryLeaf.length) { res.status(403).json({error:"forbidden"}); return; }
    const column = String(entryLeaf[Number(listing)]);
    res.set("X-Workspace", column);
  }
  const data = userInput != null ? userInput : '';
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

async function storeRateBalances(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateBalances", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/balances/rate").post((req, res, next) => rateBalances(req, res).catch(next));
  app.route("/balances/rate/draft").post((req, res, next) => storeRateBalances(req, res).catch(next));
};
