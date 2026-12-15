// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const restorePrescriptions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label }; return;
}

module.exports = { restorePrescriptions };
