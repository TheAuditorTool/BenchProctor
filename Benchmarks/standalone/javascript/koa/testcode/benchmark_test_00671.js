// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const reopenRegistrations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenRegistrations"])).rows[0]?.value ?? "");
  const listing = crypto.getCipherInfo(String(userInput))?.keyLength ?? 0;
  ctx.body = { keyLength: listing }; return;
}

const storeReopenRegistrations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenRegistrations", draft]);
  ctx.body = { saved: true };
};

module.exports = { reopenRegistrations, storeReopenRegistrations };
