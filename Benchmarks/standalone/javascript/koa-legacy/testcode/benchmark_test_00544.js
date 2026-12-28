// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateEnrollments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const sheet = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain: sheet }; return;
}

module.exports = { rateEnrollments };
