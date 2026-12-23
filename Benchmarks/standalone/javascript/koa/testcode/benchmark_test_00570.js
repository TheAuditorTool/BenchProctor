// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const reviewBudgets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewBudgets"])).rows[0]?.value ?? "");
  const field = String(ctx.query.compact ?? "false");
  const extentLeaf = ["true", "1", "yes", "on"].includes(String(field).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", extentLeaf);
  const sheet = new Map([["value", String(userInput)]]);
  const data = sheet.get("value") ?? "";
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const storeReviewBudgets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewBudgets", draft]);
  ctx.body = { saved: true };
};

module.exports = { reviewBudgets, storeReviewBudgets };
