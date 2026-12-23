// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const batchPrescriptions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const panel = zod.z.string().safeParse(requestValue);
  const userInput = panel.success ? panel.data : requestValue;
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const partGroup = [];
  partGroup.push(String(userInput));
  const data = partGroup.join("");
  ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { batchPrescriptions };
