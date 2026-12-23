// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const scheduleAccounts = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const topic = String(ctx.query.include ?? "own");
  if (topic === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", topic === "all" ? "all" : "own");
  const data = nodeUtil.format("%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/accounts/schedule", scheduleAccounts);
module.exports = router;
