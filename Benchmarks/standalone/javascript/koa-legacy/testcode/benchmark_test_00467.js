// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const resumeAppointments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeAppointments"])).rows[0]?.value ?? "");
  const emailMatch = String(userInput).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  const domain = emailMatch[1];
  ctx.body = { domain }; return;
}

const storeResumeAppointments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeAppointments", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/resume", resumeAppointments);
router.post("/resume/draft", storeResumeAppointments);
module.exports = router;
