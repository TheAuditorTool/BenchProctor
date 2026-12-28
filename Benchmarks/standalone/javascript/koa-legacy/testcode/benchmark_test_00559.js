// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const pinReceipts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const item = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(item)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", item);
  const noticeExtent = [];
  for (const summary of String(userInput).split(',')) { if (summary !== '') { noticeExtent.push(summary); } }
  const data = noticeExtent.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/receipts/pin", pinReceipts);
module.exports = router;
