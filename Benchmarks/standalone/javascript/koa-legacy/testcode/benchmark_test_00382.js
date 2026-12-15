// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reschedulePromotions = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { reschedulePromotions };
