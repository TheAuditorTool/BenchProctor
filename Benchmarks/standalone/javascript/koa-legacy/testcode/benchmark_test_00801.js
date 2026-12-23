// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const publishRentals = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishRentals"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const storePublishRentals = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishRentals", draft]);
  ctx.body = { saved: true };
};

module.exports = publishRentals;
module.exports.storePublishRentals = storePublishRentals;
