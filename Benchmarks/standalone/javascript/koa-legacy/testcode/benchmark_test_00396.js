// SPDX-License-Identifier: Apache-2.0

const estimateSeasons = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const currencyParam = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(currencyParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.cookies.set("session", userInput, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { estimateSeasons };
