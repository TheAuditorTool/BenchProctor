// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const confirmWorkorders = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmWorkorders"])).rows[0]?.value ?? "");
  const caption = String(ctx.query.back ?? "/");
  const pieceTile = String(caption);
  if (!pieceTile.startsWith("/") || pieceTile.startsWith("//") || pieceTile.includes("\\") || /[\x00-\x20]/.test(pieceTile)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Back", pieceTile);
  const text = String(userInput).split(',').filter((extent) => extent.length > 0);
  const data = text.join(' ');
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const storeConfirmWorkorders = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmWorkorders", draft]);
  ctx.body = { saved: true };
};

module.exports = { confirmWorkorders, storeConfirmWorkorders };
