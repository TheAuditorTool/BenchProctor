// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const summarizePayouts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizePayouts"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const storeSummarizePayouts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizePayouts", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/payouts/summarize", summarizePayouts);
router.post("/payouts/summarize/draft", storeSummarizePayouts);
module.exports = router;
