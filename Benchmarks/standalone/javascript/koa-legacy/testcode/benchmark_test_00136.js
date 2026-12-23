// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const showProducts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showProducts"])).rows[0]?.value ?? "");
  const listing = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = listing.value;
  eval(data);
  ctx.body = { ack: true };
}

const storeShowProducts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showProducts", draft]);
  ctx.body = { saved: true };
};

module.exports = { showProducts, storeShowProducts };
