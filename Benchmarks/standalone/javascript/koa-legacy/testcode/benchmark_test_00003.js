// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const zod = require("zod");

const duplicateCollections = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateCollections"])).rows[0]?.value ?? "");
  const summary = String(ctx.query.timezone ?? "UTC");
  const titleUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(summary);
  if (!titleUnit.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const content = titleUnit.data;
  ctx.set("X-Timezone", content);
  const columnLine = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = columnLine;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const storeDuplicateCollections = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateCollections", draft]);
  ctx.body = { saved: true };
};

module.exports = { duplicateCollections, storeDuplicateCollections };
