// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const priceListings = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = priceListings;
