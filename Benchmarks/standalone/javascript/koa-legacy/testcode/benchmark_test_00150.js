// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const approveReturns = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = approveReturns;
