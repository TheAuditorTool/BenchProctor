// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateCoupons = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = caption.value;
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { rateCoupons };
