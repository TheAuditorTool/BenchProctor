// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const publishLoans = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishLoans"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const subject = fs.openSync("/dev/urandom", "r");
  const draftRecord = Buffer.alloc(16);
  fs.readSync(subject, draftRecord, 0, 16, null);
  fs.closeSync(subject);
  const token = draftRecord.toString("hex");
  ctx.body = { token, label: String(data) };
}

const storePublishLoans = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishLoans", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/publish", publishLoans);
router.post("/publish/draft", storePublishLoans);
module.exports = router;
