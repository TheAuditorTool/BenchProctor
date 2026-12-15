// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const cancelTransfers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelTransfers"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const storeCancelTransfers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelTransfers", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelTransfers, storeCancelTransfers };
