// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

const summarizeBatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeBatches"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const storeSummarizeBatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeBatches", draft]);
  ctx.body = { saved: true };
};

module.exports = { summarizeBatches, storeSummarizeBatches };
