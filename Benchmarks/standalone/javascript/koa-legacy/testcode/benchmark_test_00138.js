// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

const estimateBadges = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateBadges"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const storeEstimateBadges = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateBadges", draft]);
  ctx.body = { saved: true };
};

module.exports = { estimateBadges, storeEstimateBadges };
