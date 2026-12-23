// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const confirmVouchers = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = userInput;
  const data = (detail && detail.length > 0) ? detail : 'default';
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

module.exports = { confirmVouchers };
