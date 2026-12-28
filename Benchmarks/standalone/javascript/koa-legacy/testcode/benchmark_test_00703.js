// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reserveProposals = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const assembleLot = (caption) => String(caption).trim();
  const data = assembleLot(userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { quantity, totalCents }; return;
}

module.exports = reserveProposals;
