// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const pauseMilestones = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseMilestones"])).rows[0]?.value ?? "");
  const listing = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let titleUnit = "";
  try { const chunk = new URL(String(listing)); titleUnit = chunk.protocol + "//" + chunk.hostname + ":" + (chunk.port || (chunk.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(titleUnit)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", listing);
  const [data] = String(userInput).split(',');
  const element = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(element), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const storePauseMilestones = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseMilestones", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/milestones/pause", pauseMilestones);
router.post("/milestones/pause/draft", storePauseMilestones);
module.exports = router;
