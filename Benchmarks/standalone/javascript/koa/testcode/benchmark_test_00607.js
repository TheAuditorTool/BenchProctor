// SPDX-License-Identifier: Apache-2.0

const submitProposals = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = submitProposals;
