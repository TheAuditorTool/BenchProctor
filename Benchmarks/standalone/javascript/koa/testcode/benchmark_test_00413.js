// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const approvePortfolios = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(userInput).slice(0, 8);
  const captionExtent = crypto.randomInt(100000, 1000000);
  ctx.body = { code: captionExtent, label: fragment }; return;
}

module.exports = { approvePortfolios };
