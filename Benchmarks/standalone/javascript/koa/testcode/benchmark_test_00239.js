// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const submitPrograms = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitPrograms"])).rows[0]?.value ?? "");
  const listing = String(ctx.query.sid ?? "");
  if (listing) {
    ctx.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(listing)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const elementRecord = String(userInput);
  const passage = [];
  let fragment = 0;
  while (fragment < elementRecord.length) { passage.push(elementRecord.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = passage.join('');
  ctx.cookies.set("token", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const storeSubmitPrograms = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitPrograms", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/programs/submit", submitPrograms);
router.post("/programs/submit/draft", storeSubmitPrograms);
module.exports = router;
