// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const rescheduleSeasons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const digest = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = rescheduleSeasons;
