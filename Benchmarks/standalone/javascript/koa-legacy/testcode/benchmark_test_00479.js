// SPDX-License-Identifier: Apache-2.0

const showClaims = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = segment.value;
  ctx.cookies.set("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { showClaims };
