// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const reopenTeams = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenTeams"])).rows[0]?.value ?? "");
  const lodash = require("lodash");
  const summary = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...summary]).slice(0, 16).join("") + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

const storeReopenTeams = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenTeams", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/teams/reopen", reopenTeams);
router.post("/teams/reopen/draft", storeReopenTeams);
module.exports = router;
