// SPDX-License-Identifier: Apache-2.0

const showFleets = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = [String(userInput), ""].filter((block) => block.length > 0)[0] ?? "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = showFleets;
