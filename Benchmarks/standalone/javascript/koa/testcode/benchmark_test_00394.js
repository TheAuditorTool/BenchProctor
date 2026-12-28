// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const listPeriods = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(ctx.query.sid ?? "");
  if (listing) {
    ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(listing)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const chunkLeaf = String(userInput);
  const piece = [];
  let paragraph = 0;
  while (paragraph < chunkLeaf.length) { piece.push(chunkLeaf.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data = piece.join('');
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { listPeriods };
