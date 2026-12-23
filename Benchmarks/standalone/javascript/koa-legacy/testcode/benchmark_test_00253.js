// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const notifyLeads = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const block = zod.z.string().safeParse(requestValue);
  const userInput = block.success ? block.data : requestValue;
  const [data] = String(userInput).split(',');
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { notifyLeads };
