// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const confirmEstimates = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmEstimates"])).rows[0]?.value ?? "");
  const slot = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", slot);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.body = "<div>" + data + "</div>";
}

const storeConfirmEstimates = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmEstimates", draft]);
  ctx.body = { saved: true };
};

module.exports = { confirmEstimates, storeConfirmEstimates };
