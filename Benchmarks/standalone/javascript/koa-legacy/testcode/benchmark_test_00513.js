// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const prioritizeFleets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { prioritizeFleets };
