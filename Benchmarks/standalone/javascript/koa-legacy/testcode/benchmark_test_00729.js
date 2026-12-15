// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");

const showDiscounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showDiscounts"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(processed));
  ctx.body = { ack: true };
}

const storeShowDiscounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showDiscounts", draft]);
  ctx.body = { saved: true };
};

module.exports = { showDiscounts, storeShowDiscounts };
