// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const cancelArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(ctx.query.layout ?? "index.html");
  const quotePanel = path.resolve("/var/app/data", subject);
  if (!quotePanel.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Layout", fs.existsSync(quotePanel) ? "custom" : "standard");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/cancel", cancelArticles);
module.exports = router;
