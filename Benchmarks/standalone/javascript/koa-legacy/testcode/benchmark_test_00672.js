// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const Router = require("@koa/router");

const rateSurveys = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateSurveys"])).rows[0]?.value ?? "");
  const strip = String(ctx.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(strip)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  ctx.set("X-Report", strip);
  const [data] = String(userInput).split(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const storeRateSurveys = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateSurveys", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/surveys/rate", rateSurveys);
router.post("/surveys/rate/draft", storeRateSurveys);
module.exports = router;
