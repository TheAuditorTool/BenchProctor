// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const stream = require("node:stream");

const finalizeStores = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeStores"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"]);
}

const storeFinalizeStores = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeStores", draft]);
  ctx.body = { saved: true };
};

module.exports = { finalizeStores, storeFinalizeStores };
