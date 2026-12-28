// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const resumeBudgets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeBudgets"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  crypto.createHash("sha256").update(data).digest("hex");
  ctx.body = { ack: true };
}

const storeResumeBudgets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeBudgets", draft]);
  ctx.body = { saved: true };
};

module.exports = resumeBudgets;
module.exports.storeResumeBudgets = storeResumeBudgets;
