// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const Router = require("@koa/router");

const unlockEnrollments = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const title = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let partLine = "";
  try { const detail = new URL(String(title)); partLine = detail.protocol + "//" + detail.hostname + ":" + (detail.port || (detail.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(partLine)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", title);
  const strip = userInput;
  const data = (strip && strip.length > 0) ? strip : 'default';
  const memo = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const pieceSlip = memo.get(String(data));
  if (pieceSlip === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(pieceSlip)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/unlock", unlockEnrollments);
module.exports = router;
