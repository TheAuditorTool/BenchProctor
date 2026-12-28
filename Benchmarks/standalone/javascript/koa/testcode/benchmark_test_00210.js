// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const pinBids = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinBids"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const sample = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!sample.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const draftSheet = sample.data;
  process.stderr.write("user action: " + String(draftSheet) + "\n");
  ctx.body = { ack: true };
}

const storePinBids = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinBids", draft]);
  ctx.body = { saved: true };
};

module.exports = { pinBids, storePinBids };
