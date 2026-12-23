// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const assignInvoices = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(ctx.query.layout ?? "index.html");
  const column = new Set(["config.json", "index.html", "readme.md"]);
  if (!column.has(layoutParam)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const slotGroup = "/var/app/data/" + layoutParam;
  ctx.set("X-Layout", fs.existsSync(slotGroup) ? "custom" : "standard");
  const data = String(userInput).replace(/\u0000/g, "");
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/invoices/assign", assignInvoices);
module.exports = router;
