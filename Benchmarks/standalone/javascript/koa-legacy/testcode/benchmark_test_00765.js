// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const submitBenefits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitBenefits"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  ctx.res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const storeSubmitBenefits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitBenefits", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/benefits/submit", submitBenefits);
router.post("/benefits/submit/draft", storeSubmitBenefits);
module.exports = router;
