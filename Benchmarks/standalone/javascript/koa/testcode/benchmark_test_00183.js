// SPDX-License-Identifier: Apache-2.0

const reviewPlans = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const sessionParam = String(ctx.query.session ?? "");
  if (sessionParam) {
    ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { reviewPlans };
