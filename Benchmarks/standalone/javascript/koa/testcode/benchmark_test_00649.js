// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const duplicateDrivers = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const layItem = (block) => String(block).trim();
  const data = layItem(userInput);
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { duplicateDrivers };
