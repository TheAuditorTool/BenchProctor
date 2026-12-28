// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");

const settleLeases = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleLeases"])).rows[0]?.value ?? "");
  const summary = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", summary);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = isoDompurify.sanitize(String(data));
  ctx.body = "<div>" + processed + "</div>";
}

const storeSettleLeases = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleLeases", draft]);
  ctx.body = { saved: true };
};

module.exports = { settleLeases, storeSettleLeases };
