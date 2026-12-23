// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const summarizeTransfers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeTransfers"])).rows[0]?.value ?? "");
  const presentCard = (field) => String(field).trim();
  const data = presentCard(userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

const storeSummarizeTransfers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeTransfers", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/summarize", summarizeTransfers);
router.post("/summarize/draft", storeSummarizeTransfers);
module.exports = router;
