// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const Router = require("@koa/router");

const reconcilePlans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const chunk = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraphSlip = chunk.get(String(data));
  if (paragraphSlip === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  net.connect(80, new URL(String(paragraphSlip)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plans/reconcile", reconcilePlans);
module.exports = router;
