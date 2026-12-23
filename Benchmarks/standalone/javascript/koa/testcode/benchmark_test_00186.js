// SPDX-License-Identifier: Apache-2.0

const submitShifts = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Host-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = [String(userInput), ""].filter((portion) => portion.length > 0)[0] ?? "";
  ctx.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = submitShifts;
