// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const summarizeUnits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeUnits"])).rows[0]?.value ?? "");
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const phrase = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  ctx.cookies.set("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const storeSummarizeUnits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeUnits", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/summarize", summarizeUnits);
router.post("/summarize/draft", storeSummarizeUnits);
module.exports = router;
