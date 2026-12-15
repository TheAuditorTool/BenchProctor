// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateInspections = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  ctx.app.context.announcement = String(parsedNum);
  ctx.body = { ack: true };
}

module.exports = rateInspections;
