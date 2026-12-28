// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitExpenses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  ctx.body = { ack: true };
}

module.exports = { splitExpenses };
