// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");
const Router = require("@koa/router");

const unlockClaims = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockClaims"])).rows[0]?.value ?? "");
  const slot = String(userInput);
  let data;
  switch (slot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = slot.normalize('NFC'); break;
    default: data = slot; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  http.get(data);
  ctx.body = { ack: true };
}

const storeUnlockClaims = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockClaims", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/claims/unlock", unlockClaims);
router.post("/claims/unlock/draft", storeUnlockClaims);
module.exports = router;
