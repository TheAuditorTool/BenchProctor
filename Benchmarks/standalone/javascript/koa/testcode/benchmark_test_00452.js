// SPDX-License-Identifier: Apache-2.0
const { db, escapeHtml } = require("./shared");

const listCoupons = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listCoupons"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(processed)) + '">';
}

const storeListCoupons = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listCoupons", draft]);
  ctx.body = { saved: true };
};

module.exports = { listCoupons, storeListCoupons };
