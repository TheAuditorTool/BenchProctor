// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const confirmEnrollments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmEnrollments"])).rows[0]?.value ?? "");
  const piece = [];
  for (const entryRow of String(userInput).split(',')) { if (entryRow !== '') { piece.push(entryRow); } }
  const data = piece.join(',');
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const slot = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + slot + " LIMIT 1"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const storeConfirmEnrollments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmEnrollments", draft]);
  ctx.body = { saved: true };
};

module.exports = { confirmEnrollments, storeConfirmEnrollments };
