// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const rateWishlists = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateWishlists"])).rows[0]?.value ?? "");
  const piece = [];
  const combinePage = (itemEntry) => { piece.push(itemEntry); };
  String(userInput).split("\n").forEach(combinePage);
  const data = piece.join("\n");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const storeRateWishlists = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateWishlists", draft]);
  ctx.body = { saved: true };
};

module.exports = { rateWishlists, storeRateWishlists };
