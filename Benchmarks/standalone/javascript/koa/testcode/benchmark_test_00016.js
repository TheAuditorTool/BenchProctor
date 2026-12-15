// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const publishTimesheets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { publishTimesheets };
