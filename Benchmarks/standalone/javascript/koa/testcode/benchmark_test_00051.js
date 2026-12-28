// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const rescheduleStores = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleStores"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

const storeRescheduleStores = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleStores", draft]);
  ctx.body = { saved: true };
};

module.exports = { rescheduleStores, storeRescheduleStores };
