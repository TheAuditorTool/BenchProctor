// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const tallyTransfers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyTransfers"])).rows[0]?.value ?? "");
  const tile = [];
  const assembleUnit = (summarySheet) => { tile.push(summarySheet); };
  String(userInput).split("\n").forEach(assembleUnit);
  const data = tile.join("\n");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const storeTallyTransfers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyTransfers", draft]);
  ctx.body = { saved: true };
};

module.exports = { tallyTransfers, storeTallyTransfers };
