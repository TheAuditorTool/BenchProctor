// SPDX-License-Identifier: Apache-2.0
const { db, renderMarkdown } = require("./shared");
const Router = require("@koa/router");

const reviewEnrollments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewEnrollments"])).rows[0]?.value ?? "");
  const combinePiece = (sentence) => String(sentence).trim();
  const data = combinePiece(userInput);
  const processed = renderMarkdown(data);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

const storeReviewEnrollments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewEnrollments", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/enrollments/review", reviewEnrollments);
router.post("/enrollments/review/draft", storeReviewEnrollments);
module.exports = router;
