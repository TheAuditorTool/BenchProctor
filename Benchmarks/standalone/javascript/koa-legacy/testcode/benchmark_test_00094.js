// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pauseRentals = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
  ctx.body = { ack: true };
}

module.exports = { pauseRentals };
