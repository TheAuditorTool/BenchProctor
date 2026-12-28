// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const prioritizeBids = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  ctx.body = { keyLength }; return;
}

module.exports = { prioritizeBids };
