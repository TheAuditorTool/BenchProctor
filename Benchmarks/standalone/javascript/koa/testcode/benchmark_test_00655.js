// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const rescheduleLessons = async (ctx) => {
  const userInput = ctx.request.body || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  ctx.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { rescheduleLessons };
