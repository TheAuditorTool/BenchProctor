// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const trackCarriers = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track", trackCarriers);
module.exports = router;
