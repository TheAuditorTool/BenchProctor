// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const mergeAddresses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeAddresses"])).rows[0]?.value ?? "");
  const notice = String(ctx.query.timezone ?? "UTC");
  const memoStack = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(notice);
  if (!memoStack.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const content = memoStack.data;
  ctx.set("X-Timezone", content);
  const record = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = record;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const storeMergeAddresses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeAddresses", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/merge", mergeAddresses);
router.post("/merge/draft", storeMergeAddresses);
module.exports = router;
