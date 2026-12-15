// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const suspendPickups = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = userInput;
  ctx.app.context.announcement = String(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suspend/:id", suspendPickups);
module.exports = router;
