// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const finalizeTeams = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeTeams"])).rows[0]?.value ?? "");
  const panel = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(panel)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const blockField = String(userInput).split(',').filter((portion) => portion.length > 0);
  const data = blockField.join(' ');
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

const storeFinalizeTeams = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeTeams", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/finalize", finalizeTeams);
router.post("/finalize/draft", storeFinalizeTeams);
module.exports = router;
