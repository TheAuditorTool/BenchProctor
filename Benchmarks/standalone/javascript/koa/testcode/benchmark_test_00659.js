// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const trackRegistrations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackRegistrations"])).rows[0]?.value ?? "");
  const sheet = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", sheet);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const storeTrackRegistrations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackRegistrations", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/track", trackRegistrations);
router.post("/track/draft", storeTrackRegistrations);
module.exports = router;
