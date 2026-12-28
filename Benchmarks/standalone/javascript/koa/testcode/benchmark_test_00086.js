// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const suspendClinics = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendClinics"])).rows[0]?.value ?? "");
  const clause = parseFloat(String(userInput));
  console.info("user action: " + String(clause));
  ctx.body = { ack: true };
}

const storeSuspendClinics = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendClinics", draft]);
  ctx.body = { saved: true };
};

module.exports = { suspendClinics, storeSuspendClinics };
