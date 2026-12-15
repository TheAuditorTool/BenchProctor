// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const reviewLeads = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength }; return;
}

module.exports = { reviewLeads };
