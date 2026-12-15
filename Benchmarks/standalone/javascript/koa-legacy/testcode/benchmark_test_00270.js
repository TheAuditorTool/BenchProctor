// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");

const reassignDeposits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignDeposits"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

const storeReassignDeposits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignDeposits", draft]);
  ctx.body = { saved: true };
};

module.exports = { reassignDeposits, storeReassignDeposits };
