// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const reserveSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const entropyArray = crypto.getRandomValues(new Uint8Array(12));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reserveSubscriptions };
