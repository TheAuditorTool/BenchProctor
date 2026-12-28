// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reviewSubscriptions = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const blockUnit = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(blockUnit));
  ctx.body = { ack: true };
}

module.exports = { reviewSubscriptions };
