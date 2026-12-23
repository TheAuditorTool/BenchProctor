// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const showPayments = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.cookies.set("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { showPayments };
