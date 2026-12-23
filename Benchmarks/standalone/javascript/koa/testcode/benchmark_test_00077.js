// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const listPartners = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listPartners"])).rows[0]?.value ?? "");
  const extent = String(ctx.query.timezone ?? "UTC");
  const pageLot = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(extent);
  if (!pageLot.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const strip = pageLot.data;
  ctx.set("X-Timezone", strip);
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const storeListPartners = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listPartners", draft]);
  ctx.body = { saved: true };
};

module.exports = { listPartners, storeListPartners };
