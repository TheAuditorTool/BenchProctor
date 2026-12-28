// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const lockSuppliers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockSuppliers"])).rows[0]?.value ?? "");
  const text = crypto.getCipherInfo(String(userInput)).keyLength;
  ctx.body = { keyLength: text }; return;
}

const storeLockSuppliers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockSuppliers", draft]);
  ctx.body = { saved: true };
};

module.exports = { lockSuppliers, storeLockSuppliers };
