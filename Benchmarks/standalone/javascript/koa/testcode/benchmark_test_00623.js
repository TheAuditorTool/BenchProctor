// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const planPromotions = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  Object.assign(ctx.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plan", planPromotions);
module.exports = router;
