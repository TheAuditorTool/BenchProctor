// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activatePickups = async (ctx) => {
  const userInput = ctx.request.body || "";
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(userInput) }).end();
}

const router = new Router();
router.post("/pickups/activate", activatePickups);
module.exports = router;
