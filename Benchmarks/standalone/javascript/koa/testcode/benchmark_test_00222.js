// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const approveGrants = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  ctx.res.setHeader("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sessionParam = String(ctx.query.session ?? "");
  if (sessionParam) {
    ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/grants/approve", approveGrants);
module.exports = router;
