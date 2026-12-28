// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const holdCoupons = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdCoupons"])).rows[0]?.value ?? "");
  const section = userInput;
  const data = (section && section.length > 0) ? section : 'default';
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const storeHoldCoupons = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdCoupons", draft]);
  ctx.body = { saved: true };
};

module.exports = { holdCoupons, storeHoldCoupons };
