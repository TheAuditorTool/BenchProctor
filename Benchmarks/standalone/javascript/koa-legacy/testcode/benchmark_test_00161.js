// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const showPromotions = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showPromotions"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain }; return;
}

const storeShowPromotions = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showPromotions", draft]);
  ctx.body = { saved: true };
};

module.exports = { showPromotions, storeShowPromotions };
