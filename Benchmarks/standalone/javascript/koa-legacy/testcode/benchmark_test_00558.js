// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const archiveRegistrations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = [];
  segment.push(String(userInput));
  const data = segment.join("");
  ctx.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { archiveRegistrations };
