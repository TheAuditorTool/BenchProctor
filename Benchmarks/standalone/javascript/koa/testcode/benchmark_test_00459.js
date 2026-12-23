// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const Router = require("@koa/router");

const reopenFulfillments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const title = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let fieldLine = "";
  try { const summary = new URL(String(title)); fieldLine = summary.protocol + "//" + summary.hostname + ":" + (summary.port || (summary.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fieldLine)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", title);
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/fulfillments/reopen", reopenFulfillments);
module.exports = router;
