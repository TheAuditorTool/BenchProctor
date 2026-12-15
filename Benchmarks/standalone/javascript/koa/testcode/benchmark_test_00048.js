// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const dgram = require("dgram");
const Router = require("@koa/router");

const reopenCategories = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenCategories"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const targetUrl = data;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(targetUrl)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

const storeReopenCategories = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenCategories", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/reopen", reopenCategories);
router.post("/reopen/draft", storeReopenCategories);
module.exports = router;
