// SPDX-License-Identifier: Apache-2.0

const approvePrices = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { approvePrices };
