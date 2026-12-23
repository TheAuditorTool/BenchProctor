// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const reviewAllocations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewAllocations"])).rows[0]?.value ?? "");
  const layGroup = (piece) => String(piece).trim();
  const data = layGroup(userInput);
  const recordLeaf = String(data).slice(0, 8);
  const posting = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: posting, label: recordLeaf }; return;
}

const storeReviewAllocations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewAllocations", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/review", reviewAllocations);
router.post("/review/draft", storeReviewAllocations);
module.exports = router;
