// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const approveItineraries = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = crypto.getRandomValues(new Uint8Array(12));
  const stripLine = Buffer.from(extent);
  const token = stripLine.toString("hex") + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { approveItineraries };
