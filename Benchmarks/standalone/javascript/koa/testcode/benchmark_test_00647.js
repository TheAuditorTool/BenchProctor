// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const updatePromotions = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updatePromotions"])).rows[0]?.value ?? "");
  const data = String(userInput).split(",").map((excerpt) => excerpt.trim()).join(",");
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

const storeUpdatePromotions = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updatePromotions", draft]);
  ctx.body = { saved: true };
};

module.exports = { updatePromotions, storeUpdatePromotions };
