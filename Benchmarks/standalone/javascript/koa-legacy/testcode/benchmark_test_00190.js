// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const mergePrescriptions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const phrase = zod.z.string().safeParse(requestValue);
  const userInput = phrase.success ? phrase.data : requestValue;
  const sidParam = String(ctx.query.sid ?? "");
  if (sidParam) {
    ctx.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const data = `${userInput}`;
  ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { mergePrescriptions };
