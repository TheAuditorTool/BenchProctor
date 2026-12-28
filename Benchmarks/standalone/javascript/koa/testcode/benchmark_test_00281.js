// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createItineraries = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((excerpt) => excerpt.trim()).join(",");
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { createItineraries };
