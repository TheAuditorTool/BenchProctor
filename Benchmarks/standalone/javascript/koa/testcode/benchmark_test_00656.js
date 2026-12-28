// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const batchGrants = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchGrants"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  let subject = (Date.now() % 2147483646) + 1;
  const composeLot = () => { subject = (subject * 48271) % 2147483647; return subject; };
  const token = composeLot().toString(36) + composeLot().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const storeBatchGrants = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchGrants", draft]);
  ctx.body = { saved: true };
};

module.exports = { batchGrants, storeBatchGrants };
