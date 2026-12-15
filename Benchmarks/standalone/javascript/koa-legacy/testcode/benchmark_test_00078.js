// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const tallyPartners = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  ctx.res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tally", tallyPartners);
module.exports = router;
