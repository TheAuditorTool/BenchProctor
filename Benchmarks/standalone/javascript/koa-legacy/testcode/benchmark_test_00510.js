// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const scheduleInstallments = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).split(",").map((phrase) => phrase.trim()).join(",");
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { scheduleInstallments };
