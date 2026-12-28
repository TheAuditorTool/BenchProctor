// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const suspendTickets = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = [];
  piece.push(String(userInput));
  const data = piece.join("");
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { suspendTickets };
