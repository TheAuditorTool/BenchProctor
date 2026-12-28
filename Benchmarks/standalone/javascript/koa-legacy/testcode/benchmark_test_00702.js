// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const priceMenus = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceMenus"])).rows[0]?.value ?? "");
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

const storePriceMenus = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceMenus", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/price", priceMenus);
router.post("/price/draft", storePriceMenus);
module.exports = router;
