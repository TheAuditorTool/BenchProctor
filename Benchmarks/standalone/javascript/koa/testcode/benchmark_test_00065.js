// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const tallyMemberships = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  ctx.redirect(userInput);
}

module.exports = { tallyMemberships };
