// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const summarizePrescriptions = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(userInput).split(',').filter((tileUnit) => tileUnit.length > 0);
  const data = record.join(' ');
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = { summarizePrescriptions };
