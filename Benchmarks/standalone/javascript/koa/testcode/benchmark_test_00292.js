// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const settleBudgets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleBudgets"])).rows[0]?.value ?? "");
  const section = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = section.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const storeSettleBudgets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleBudgets", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/budgets/settle", settleBudgets);
router.post("/budgets/settle/draft", storeSettleBudgets);
module.exports = router;
