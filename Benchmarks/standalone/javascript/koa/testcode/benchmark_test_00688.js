// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const assignClinics = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignClinics"])).rows[0]?.value ?? "");
  const element = String(ctx.query.compact ?? "false");
  const itemPanel = ["true", "1", "yes", "on"].includes(String(element).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", itemPanel);
  const title = new Map([["value", String(userInput)]]);
  const data = title.get("value") ?? "";
  const sample = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(sample));
  ctx.body = { ack: true };
}

const storeAssignClinics = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignClinics", draft]);
  ctx.body = { saved: true };
};

module.exports = { assignClinics, storeAssignClinics };
