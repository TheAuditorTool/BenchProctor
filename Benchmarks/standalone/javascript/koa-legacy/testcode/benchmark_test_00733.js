// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const lockDeliveries = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockDeliveries"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const storeLockDeliveries = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockDeliveries", draft]);
  ctx.body = { saved: true };
};

module.exports = { lockDeliveries, storeLockDeliveries };
