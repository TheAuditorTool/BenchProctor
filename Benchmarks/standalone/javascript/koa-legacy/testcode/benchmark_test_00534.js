// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const finalizeContracts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeContracts"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const storeFinalizeContracts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeContracts", draft]);
  ctx.body = { saved: true };
};

module.exports = { finalizeContracts, storeFinalizeContracts };
