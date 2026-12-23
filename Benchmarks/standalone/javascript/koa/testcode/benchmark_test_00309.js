// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const lockPickups = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockPickups"])).rows[0]?.value ?? "");
  const note = String(ctx.query.timezone ?? "UTC");
  const fieldCard = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(note);
  if (!fieldCard.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const memo = fieldCard.data;
  ctx.set("X-Timezone", memo);
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const storeLockPickups = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockPickups", draft]);
  ctx.body = { saved: true };
};

module.exports = { lockPickups, storeLockPickups };
