// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reopenAllocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const segment = zod.z.string().safeParse(requestValue);
  const userInput = segment.success ? segment.data : requestValue;
  const [data] = String(userInput).split(',');
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { reopenAllocations };
