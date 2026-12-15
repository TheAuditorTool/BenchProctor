// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const reconcileBatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileBatches"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const storeReconcileBatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileBatches", draft]);
  ctx.body = { saved: true };
};

module.exports = { reconcileBatches, storeReconcileBatches };
