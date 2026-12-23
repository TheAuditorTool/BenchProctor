// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const settleQuotes = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleQuotes"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const part = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + part + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const storeSettleQuotes = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleQuotes", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/settle", settleQuotes);
router.post("/settle/draft", storeSettleQuotes);
module.exports = router;
