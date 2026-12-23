// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const planClinics = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planClinics"])).rows[0]?.value ?? "");
  const slot = String(ctx.query.expanded ?? "true");
  const panelLeaf = ["true", "1", "yes", "on"].includes(String(slot).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", panelLeaf);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const storePlanClinics = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planClinics", draft]);
  ctx.body = { saved: true };
};

module.exports = { planClinics, storePlanClinics };
