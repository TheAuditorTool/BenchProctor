// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const settleOrders = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleOrders"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

const storeSettleOrders = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleOrders", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/orders/settle", settleOrders);
router.post("/orders/settle/draft", storeSettleOrders);
module.exports = router;
