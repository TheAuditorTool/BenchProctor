// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const settlePackages = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settlePackages"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.append("Refresh", "0; url=" + String(processed));
  ctx.status = 200;
}

const storeSettlePackages = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settlePackages", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/packages/settle", settlePackages);
router.post("/packages/settle/draft", storeSettlePackages);
module.exports = router;
