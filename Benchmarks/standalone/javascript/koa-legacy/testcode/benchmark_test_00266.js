// SPDX-License-Identifier: Apache-2.0

const reconcileMilestones = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const currencyParam = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(currencyParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.cookies.set("__Host-session", userInput, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { reconcileMilestones };
