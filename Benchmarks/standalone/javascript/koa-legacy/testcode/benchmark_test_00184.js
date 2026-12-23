// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

const lockPlans = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockPlans"])).rows[0]?.value ?? "");
  const cell = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cell)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", cell);
  const data = userInput != null ? userInput : '';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

const storeLockPlans = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockPlans", draft]);
  ctx.body = { saved: true };
};

module.exports = { lockPlans, storeLockPlans };
