// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const scheduleFulfillments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleFulfillments"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const storeScheduleFulfillments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleFulfillments", draft]);
  ctx.body = { saved: true };
};

module.exports = { scheduleFulfillments, storeScheduleFulfillments };
