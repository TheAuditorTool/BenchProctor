// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const planFulfillments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planFulfillments"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("sha3-256").update(data).digest("hex");
  ctx.body = { ack: true };
}

const storePlanFulfillments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planFulfillments", draft]);
  ctx.body = { saved: true };
};

module.exports = { planFulfillments, storePlanFulfillments };
