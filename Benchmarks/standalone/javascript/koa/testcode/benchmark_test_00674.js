// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const pauseVendors = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseVendors"])).rows[0]?.value ?? "");
  const row = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(row))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", row);
  const data = String(userInput).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const storePauseVendors = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseVendors", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/pause", pauseVendors);
router.post("/pause/draft", storePauseVendors);
module.exports = router;
