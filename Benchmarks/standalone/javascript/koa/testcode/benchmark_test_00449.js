// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const restoreTimesheets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreTimesheets"])).rows[0]?.value ?? "");
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(userInput));
  ctx.body = { ack: true };
}

const storeRestoreTimesheets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreTimesheets", draft]);
  ctx.body = { saved: true };
};

module.exports = { restoreTimesheets, storeRestoreTimesheets };
