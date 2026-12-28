// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pinGuests = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const combineCard = (sample) => String(sample).trim();
  const data = combineCard(userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { pinGuests };
