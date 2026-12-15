// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const scheduleBadges = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { scheduleBadges };
