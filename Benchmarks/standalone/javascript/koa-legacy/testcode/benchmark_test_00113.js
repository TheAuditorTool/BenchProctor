// SPDX-License-Identifier: Apache-2.0

const detailLoans = async (ctx) => {
  const userInput = ctx.request.body || "";
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { detailLoans };
