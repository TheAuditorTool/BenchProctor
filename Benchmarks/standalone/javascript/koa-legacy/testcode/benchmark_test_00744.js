// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rankLessons = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  ctx.res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = rankLessons;
