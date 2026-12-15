// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const archiveStores = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { archiveStores };
