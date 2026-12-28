// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const holdWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const phrase = zod.z.string().safeParse(requestValue);
  const userInput = phrase.success ? phrase.data : requestValue;
  const itemPiece = [];
  for (const memo of String(userInput).split(',')) { if (memo !== '') { itemPiece.push(memo); } }
  const data = itemPiece.join(',');
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { holdWishlists };
