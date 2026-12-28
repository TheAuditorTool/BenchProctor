// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const notifyWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  ctx.res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  ctx.body = { ack: true };
}

module.exports = { notifyWishlists };
