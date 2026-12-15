// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const Router = require("@koa/router");

const confirmReviews = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmReviews"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const storeConfirmReviews = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmReviews", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/reviews/confirm", confirmReviews);
router.post("/reviews/confirm/draft", storeConfirmReviews);
module.exports = router;
