// SPDX-License-Identifier: Apache-2.0

const finalizeDrivers = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  ctx.res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = finalizeDrivers;
