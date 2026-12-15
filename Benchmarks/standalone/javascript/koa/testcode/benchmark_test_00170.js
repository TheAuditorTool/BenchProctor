// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsonwebtoken = require("jsonwebtoken");

const updateListings = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateListings"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const storeUpdateListings = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateListings", draft]);
  ctx.body = { saved: true };
};

module.exports = { updateListings, storeUpdateListings };
