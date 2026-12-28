// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const publishGuests = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const topic = zod.z.string().safeParse(requestValue);
  const userInput = topic.success ? topic.data : requestValue;
  const quotePage = [];
  for (const element of String(userInput).split(',')) { if (element !== '') { quotePage.push(element); } }
  const data = quotePage.join(',');
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { publishGuests };
