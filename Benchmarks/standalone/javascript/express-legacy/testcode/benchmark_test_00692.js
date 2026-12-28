// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function settleListings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleListings"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ name: userRow ? userRow.name : null }); return;
}

async function storeSettleListings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleListings", draft]);
  res.json({ saved: true });
}

module.exports = { settleListings, storeSettleListings };
