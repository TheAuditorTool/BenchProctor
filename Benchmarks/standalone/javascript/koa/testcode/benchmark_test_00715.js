// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const publishDeliveries = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishDeliveries"])).rows[0]?.value ?? "");
  const chunk = String(ctx.query.back ?? "/");
  const listingPage = String(chunk);
  if (!listingPage.startsWith("/") || listingPage.startsWith("//") || listingPage.includes("\\") || /[\x00-\x20]/.test(listingPage)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", listingPage);
  const cell = String(userInput).split(',').filter((entry) => entry.length > 0);
  const data = cell.join(' ');
  const record = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const topicBatch = record.get(String(data));
  if (topicBatch === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(topicBatch));
  ctx.status = 302;
}

const storePublishDeliveries = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishDeliveries", draft]);
  ctx.body = { saved: true };
};

module.exports = publishDeliveries;
module.exports.storePublishDeliveries = storePublishDeliveries;
