// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const lockCarriers = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { lockCarriers };
