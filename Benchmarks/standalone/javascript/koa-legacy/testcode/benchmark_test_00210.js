// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const resumeWarehouses = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const sentence = [];
  for (const rowPiece of String(userInput).split(',')) { if (rowPiece !== '') { sentence.push(rowPiece); } }
  const data = sentence.join(',');
  ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { resumeWarehouses };
