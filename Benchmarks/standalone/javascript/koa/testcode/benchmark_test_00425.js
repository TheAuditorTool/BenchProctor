// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitTeams = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (runtimeCause) { data = userInput; }
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Host-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { splitTeams };
