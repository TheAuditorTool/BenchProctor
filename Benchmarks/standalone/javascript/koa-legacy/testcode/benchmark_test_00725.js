// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const unlockBids = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockBids"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(processed) }).end();
}

const storeUnlockBids = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockBids", draft]);
  ctx.body = { saved: true };
};

module.exports = { unlockBids, storeUnlockBids };
