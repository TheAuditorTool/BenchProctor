// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const prioritizeTenants = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeTenants"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const storePrioritizeTenants = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeTenants", draft]);
  ctx.body = { saved: true };
};

module.exports = prioritizeTenants;
module.exports.storePrioritizeTenants = storePrioritizeTenants;
