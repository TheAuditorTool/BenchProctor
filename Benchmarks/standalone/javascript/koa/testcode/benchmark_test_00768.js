// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reviewBatches = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const adaptPanel = (memoLine) => String(memoLine).trim();
  const data = adaptPanel(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { reviewBatches };
