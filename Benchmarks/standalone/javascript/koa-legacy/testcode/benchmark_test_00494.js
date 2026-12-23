// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rescheduleAllocations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Host-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceProblem) { data = userInput; }
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { rescheduleAllocations };
