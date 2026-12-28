// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const reconcileAppointments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileAppointments"])).rows[0]?.value ?? "");
  const chunk = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", chunk);
  const data = String(userInput).split(",").map((chunkEntry) => chunkEntry.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const storeReconcileAppointments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileAppointments", draft]);
  ctx.body = { saved: true };
};

module.exports = { reconcileAppointments, storeReconcileAppointments };
