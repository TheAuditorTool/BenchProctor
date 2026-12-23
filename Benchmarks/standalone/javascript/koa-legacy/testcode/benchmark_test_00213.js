// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const holdFulfillments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdFulfillments"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const item = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const excerptField = item.get(String(data));
  if (excerptField === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(excerptField) }).end();
}

const storeHoldFulfillments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdFulfillments", draft]);
  ctx.body = { saved: true };
};

module.exports = { holdFulfillments, storeHoldFulfillments };
