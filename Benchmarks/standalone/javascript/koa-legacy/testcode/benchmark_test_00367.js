// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const updateRentals = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateRentals"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const storeUpdateRentals = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateRentals", draft]);
  ctx.body = { saved: true };
};

module.exports = { updateRentals, storeUpdateRentals };
