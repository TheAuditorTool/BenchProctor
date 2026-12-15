// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const settleClaims = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.app.context.announcement = String(processed);
  ctx.body = { ack: true };
}

module.exports = { settleClaims };
