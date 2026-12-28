// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const confirmExpenses = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  let summary = "";
  try { summary = fs.realpathSync(path.resolve("/var/app/data", userInput)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!summary.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.copyFileSync(summary, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/expenses/confirm", confirmExpenses);
module.exports = router;
