// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const showFulfillments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showFulfillments"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + parsedId + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const storeShowFulfillments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showFulfillments", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/fulfillments/show", showFulfillments);
router.post("/fulfillments/show/draft", storeShowFulfillments);
module.exports = router;
