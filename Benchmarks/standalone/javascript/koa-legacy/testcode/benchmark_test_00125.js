// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const finalizeLeads = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeLeads"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  ctx.body = { keyLength }; return;
}

const storeFinalizeLeads = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeLeads", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/finalize", finalizeLeads);
router.post("/finalize/draft", storeFinalizeLeads);
module.exports = router;
