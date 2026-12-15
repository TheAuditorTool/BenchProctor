// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const stream = require("node:stream");

const notifyInstallments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyInstallments"])).rows[0]?.value ?? "");
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const storeNotifyInstallments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyInstallments", draft]);
  ctx.body = { saved: true };
};

module.exports = { notifyInstallments, storeNotifyInstallments };
