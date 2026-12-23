// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const holdReviews = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdReviews"])).rows[0]?.value ?? "");
  const clause = new Map([["value", String(userInput)]]);
  const data = clause.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const storeHoldReviews = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdReviews", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/hold", holdReviews);
router.post("/hold/draft", storeHoldReviews);
module.exports = router;
