// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createKits = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(ctx.query.session ?? "");
  if (sample) {
    ctx.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sample)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const fragmentBlock = String(userInput).split(',').filter((memo) => memo.length > 0);
  const data = fragmentBlock.join(' ');
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Host-sid", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { createKits };
