// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const priceFleets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  console.info("user action: " + String(processed));
  ctx.body = { ack: true };
}

module.exports = { priceFleets };
