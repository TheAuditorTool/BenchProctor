// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const reassignTours = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { reassignTours };
