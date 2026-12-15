// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const resumeChannels = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { resumeChannels };
