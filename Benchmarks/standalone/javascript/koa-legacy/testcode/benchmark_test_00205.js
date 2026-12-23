// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const assignLots = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/lots/assign", assignLots);
module.exports = router;
