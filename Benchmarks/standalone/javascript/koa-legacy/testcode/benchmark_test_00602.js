// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const suspendWarehouses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(ctx.query.skin ?? "config.json");
  let elementLeaf = "";
  try { elementLeaf = fs.realpathSync(path.resolve("/var/app/data", chunk)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!elementLeaf.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Skin", fs.existsSync(elementLeaf) ? "custom" : "standard");
  const item = String(userInput);
  const outline = [];
  let summary = 0;
  while (summary < item.length) { outline.push(item.slice(summary, summary + 4096)); summary += 4096; }
  const data = outline.join('');
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warehouses/suspend", suspendWarehouses);
module.exports = router;
