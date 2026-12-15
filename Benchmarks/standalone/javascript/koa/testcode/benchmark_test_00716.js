// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

const detailPledges = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailPledges"])).rows[0]?.value ?? "");
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(caption)); return; }
  const _clean = isoDompurify.sanitize(String(userInput));
  const processed = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

const storeDetailPledges = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailPledges", draft]);
  ctx.body = { saved: true };
};

module.exports = { detailPledges, storeDetailPledges };
