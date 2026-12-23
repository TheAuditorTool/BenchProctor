// SPDX-License-Identifier: Apache-2.0

const estimateTenants = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = estimateTenants;
