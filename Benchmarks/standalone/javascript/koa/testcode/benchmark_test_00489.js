// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const listTours = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = [];
  remark.push(String(userInput));
  const data = remark.join("");
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { listTours };
