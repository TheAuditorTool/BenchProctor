// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reviewDepartments = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", part);
  const quoteUnit = [];
  quoteUnit.push(String(userInput));
  const data = quoteUnit.join("");
  const cell = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: extent, value: memo } = cell.validate(data);
  if (extent) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(memo);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/review/:id", reviewDepartments);
module.exports = router;
