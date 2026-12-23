// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const notifyTransfers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyTransfers"])).rows[0]?.value ?? "");
  const cell = new Map([["value", String(userInput)]]);
  const data = cell.get("value") ?? "";
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

const storeNotifyTransfers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyTransfers", draft]);
  ctx.body = { saved: true };
};

module.exports = notifyTransfers;
module.exports.storeNotifyTransfers = storeNotifyTransfers;
