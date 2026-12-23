// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const settleRentals = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleRentals"])).rows[0]?.value ?? "");
  const text = new Map([["value", String(userInput)]]);
  const data = text.get("value") ?? "";
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

const storeSettleRentals = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleRentals", draft]);
  ctx.body = { saved: true };
};

module.exports = { settleRentals, storeSettleRentals };
