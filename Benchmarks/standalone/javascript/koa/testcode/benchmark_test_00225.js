// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reassignTerms = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { reassignTerms };
