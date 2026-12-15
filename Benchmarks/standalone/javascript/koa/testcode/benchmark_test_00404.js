// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const extendMemberships = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendMemberships"])).rows[0]?.value ?? "");
  const _coerced = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
  const boundedVal = _coerced;
  const quantity = boundedVal;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

const storeExtendMemberships = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendMemberships", draft]);
  ctx.body = { saved: true };
};

module.exports = { extendMemberships, storeExtendMemberships };
