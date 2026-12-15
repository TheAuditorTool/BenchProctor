// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const extendPromotions = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendPromotions"])).rows[0]?.value ?? "");
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const storeExtendPromotions = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendPromotions", draft]);
  ctx.body = { saved: true };
};

module.exports = { extendPromotions, storeExtendPromotions };
