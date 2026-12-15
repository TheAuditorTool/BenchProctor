// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const pinCarts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinCarts"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const storePinCarts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinCarts", draft]);
  ctx.body = { saved: true };
};

module.exports = { pinCarts, storePinCarts };
