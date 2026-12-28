// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const confirmCarts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(ctx.query.session ?? "");
  if (memo) {
    ctx.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(memo)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const noteColumn = String(userInput).split(',').filter((sentence) => sentence.length > 0);
  const data = noteColumn.join(' ');
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("sid", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { confirmCarts };
