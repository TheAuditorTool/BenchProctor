// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const suspendBudgets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const slot = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = slot;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { suspendBudgets };
