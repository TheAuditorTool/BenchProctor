// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createTours = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(userInput));
  ctx.body = { ack: true };
}

module.exports = { createTours };
