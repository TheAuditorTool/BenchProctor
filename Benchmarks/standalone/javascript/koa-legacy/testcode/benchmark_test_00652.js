// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const reconcileOrders = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (serviceFault) { data = String(userInput); }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/orders/reconcile", reconcileOrders);
module.exports = router;
