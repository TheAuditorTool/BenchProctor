// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const duplicateClaims = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = duplicateClaims;
